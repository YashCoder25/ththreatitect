import { useState } from 'react';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { contact } from '../../data/site';
import { services } from '../../data/services';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const empty = { name: '', email: '', company: '', service: '', message: '' };
const field =
  'w-full rounded-2xl border border-navy/15 bg-ice/60 px-4 py-3.5 text-navy placeholder:text-slate/70 transition duration-300 focus:border-cobalt/70 focus:bg-snow focus:outline-none focus-visible:ring-0';

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message) {
      setStatus({ type: 'error', message: 'Add your name, a valid email and a message, then send again.' });
      return;
    }

    if (!ENDPOINT) {
      const body = `${form.message}\n\n${form.name}${form.company ? `, ${form.company}` : ''}\n${form.email}`;
      const subject = `Enquiry${form.service ? `: ${form.service}` : ''}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ type: 'success', message: 'Your email app is open with the message ready to send.' });
      return;
    }

    setStatus({ type: 'sending', message: 'Sending…' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setForm(empty);
      setStatus({ type: 'success', message: 'Message sent. We’ll reply within one business day.' });
    } catch {
      setStatus({ type: 'error', message: `The message didn’t send. Email us directly at ${contact.email}.` });
    }
  };

  return (
    <Section id="contact" className="bg-snow" title="Tell us what you need protected." intro="Share a little about your systems and goals. We’ll come back with a scoped plan.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
        <Reveal className="space-y-4 sm:space-y-5">
          <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-[0.95rem] text-navy transition hover:text-cobalt sm:gap-4 sm:text-lg">
            <span className="glass grid h-11 w-11 shrink-0 place-items-center rounded-full text-cobalt sm:h-12 sm:w-12"><FiMail aria-hidden="true" /></span>
            <span className="min-w-0 break-words">{contact.email}</span>
          </a>
          <p className="flex items-center gap-3 text-[0.95rem] text-slate sm:gap-4 sm:text-lg">
            <span className="glass grid h-11 w-11 shrink-0 place-items-center rounded-full text-cobalt sm:h-12 sm:w-12"><FiMapPin aria-hidden="true" /></span>
            <span className="min-w-0">{contact.location}</span>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="p-5 sm:p-10">
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-navy">
                Name
                <input name="name" autoComplete="name" required value={form.name} onChange={update} className={field} />
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy">
                Work email
                <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} className={field} />
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy">
                Company <span className="sr-only">(optional)</span>
                <input name="company" autoComplete="organization" value={form.company} onChange={update} className={field} />
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy">
                Service
                <select name="service" value={form.service} onChange={update} className={field}>
                  <option value="">Not sure yet</option>
                  {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-navy sm:col-span-2">
                Message
                <textarea name="message" rows={5} required value={form.message} onChange={update} className={`${field} resize-y`} />
              </label>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                <Button type="submit" disabled={status.type === 'sending'} className="w-full disabled:opacity-60 sm:w-auto">
                  <FiSend aria-hidden="true" /> Send message
                </Button>
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${status.type === 'error' ? 'text-[#B42318]' : 'text-cobalt'}`}
                >
                  {status.message}
                </p>
              </div>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}
