import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { FiActivity, FiEye, FiLock, FiMail, FiPause, FiPlay, FiShield } from 'react-icons/fi';
import Mark from '../layout/Mark';
import Section from '../ui/Section';
import ThreatDefenseCanvas from './ThreatDefenseCanvas';

const scenarios = [
  {
    id: 'phishing',
    code: '01',
    time: '00:00',
    title: 'Phishing & Initial Access',
    threat: 'A spoofed banking verification lure targets finance staff to harvest session credentials.',
    defenseTitle: 'Secure SDLC & VAPT',
    defenseDetail: 'Attack-surface hardening, SPF/DMARC enforcement, and simulated phishing & app testing close entry paths early.',
    status: 'ENTRY VECTOR HARDENED',
    metric: 'VAPT · AppSec',
    icon: FiMail,
  },
  {
    id: 'credential',
    code: '02',
    time: '02:14 UTC',
    title: 'Credential Abuse Detected',
    threat: 'Stolen credentials are replayed from an unrecognized device and anomalous ASN outside business hours.',
    defenseTitle: '24/7 SOC Monitoring',
    defenseDetail: 'Continuous SIEM correlation flags impossible travel and revokes compromised tokens before privilege escalation.',
    status: 'SESSION REVOKED IN REAL TIME',
    metric: '24/7 Managed SOC',
    icon: FiActivity,
  },
  {
    id: 'lateral',
    code: '03',
    time: '02:19 UTC',
    title: 'Ransomware & Lateral Drift',
    threat: 'Automated payload probes internal shares and attempts to encrypt critical workloads.',
    defenseTitle: 'Zero-Trust Containment',
    defenseDetail: 'Segmented boundaries and automated SOC playbooks isolate the host before lateral movement spreads.',
    status: 'WORKLOAD ISOLATED',
    metric: 'Containment · Response',
    icon: FiLock,
  },
  {
    id: 'darkweb',
    code: '04',
    time: '03:40 UTC',
    title: 'Darkweb Exposure & Governance',
    threat: 'Leaked credentials or vendor data surface on darkweb marketplaces, creating audit and regulatory exposure.',
    defenseTitle: 'Darkweb Intel & GRC Readiness',
    defenseDetail: 'Darkweb intelligence triggers rotation while ISO 27001, SOC 2, and vCISO workflows keep evidence audit-ready.',
    status: 'GOVERNED & AUDIT-READY',
    metric: 'Darkweb Intel · ISO 27001 · SOC 2',
    icon: FiEye,
  },
];

const CYCLE_MS = 5500;

/** Interactive cybersecurity attack-to-defense simulation replacing the legacy video film. */
export default function ThreatDefense() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const containerRef = useRef(null);
  const shieldRef = useRef(null);
  const inView = useInView(containerRef, { amount: 0.35 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % scenarios.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [playing, inView, reduce]);

  const current = scenarios[active];
  const CurrentIcon = current.icon;

  return (
    <Section
      id="threats"
      className="on-navy relative overflow-hidden bg-navy-950 text-snow/80"
      title="How an ordinary day becomes a breach — and where we stop it."
      intro="Follow an illustrative cyber attack across four stages to see how Threatitect intercepts threats before they become headlines."
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cobalt/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_32%,rgba(0,102,255,0.16),transparent_48%)]"
      />

      <div ref={containerRef} className="relative grid gap-6 lg:grid-cols-[1.02fr_1.18fr] lg:items-stretch">
        {/* Interactive Stage Timeline */}
        <div className="flex flex-col gap-3">
          <div className="mb-1 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-sky">
            <span className="inline-flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${playing && !reduce ? 'animate-pulse bg-cobalt' : 'bg-sky/60'}`} />
              Live Threat Simulation
            </span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause automatic stage progression' : 'Resume automatic stage progression'}
              className="inline-flex items-center gap-1.5 rounded-full border border-snow/15 bg-snow/[0.06] px-3 py-1 text-[11px] font-medium tracking-wider text-snow transition hover:border-cobalt/60 hover:bg-cobalt/20"
            >
              {playing ? <FiPause size={12} aria-hidden="true" /> : <FiPlay size={12} aria-hidden="true" />}
              {playing ? 'Auto-cycling' : 'Paused'}
            </button>
          </div>

          {scenarios.map((item, idx) => {
            const selected = idx === active;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActive(idx);
                  setPlaying(false);
                }}
                className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                  selected
                    ? 'border-cobalt/70 bg-navy shadow-[0_20px_50px_-24px_rgba(0,102,255,0.75)]'
                    : 'border-snow/10 bg-snow/[0.03] hover:border-snow/25 hover:bg-snow/[0.06]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition ${
                        selected
                          ? 'border-cobalt bg-cobalt text-snow'
                          : 'border-snow/15 bg-snow/[0.05] text-sky group-hover:border-cobalt/50'
                      }`}
                    >
                      <Icon aria-hidden="true" className="text-lg" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-sky">STAGE {item.code}</span>
                        <span aria-hidden="true" className="text-snow/30">·</span>
                        <span className="font-mono text-snow/60">{item.time}</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold text-snow">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-snow/75">{item.threat}</p>
                    </div>
                  </div>
                </div>

                {selected && (
                  <motion.div
                    aria-hidden="true"
                    key={`progress-${active}-${playing}`}
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-cobalt"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: playing && !reduce ? CYCLE_MS / 1000 : 0.35, ease: 'linear' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Cinematic Radar & Active Defense HUD */}
        <div className="glass-navy relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="cyber-grid-dark pointer-events-none absolute inset-0 opacity-45" />

          {/* Top Telemetry Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-snow/10 pb-4">
            <div className="flex items-center gap-2.5">
              <FiShield aria-hidden="true" className="text-cobalt" />
              <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-snow">
                Threatitect Active Shield
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.span
                key={current.status}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-2 rounded-full border border-cobalt/50 bg-cobalt/15 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-sky"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                {current.status}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Interactive Tactical Canvas */}
          <div className="relative my-4 flex flex-1 items-center justify-center min-h-[16rem] sm:min-h-[19rem]">
            <ThreatDefenseCanvas stage={active} target={shieldRef} />
            <motion.div
              ref={shieldRef}
              key={`shield-${active}`}
              initial={reduce ? false : { scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative z-10 grid h-24 w-24 place-items-center rounded-2xl border border-cobalt/50 bg-navy-950/90 shadow-[0_0_50px_-10px_rgba(0,102,255,0.85)] backdrop-blur-md"
            >
              <Mark onDark className="h-9 w-auto" />
            </motion.div>
          </div>

          {/* Bottom Response Readout */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="relative z-10 rounded-2xl border border-snow/15 bg-navy/85 p-5 backdrop-blur-md"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <CurrentIcon aria-hidden="true" className="text-cobalt" />
                  <h4 className="font-display text-base font-semibold text-snow">{current.defenseTitle}</h4>
                </div>
                <span className="rounded-md border border-snow/15 bg-snow/[0.06] px-2.5 py-1 font-mono text-[11px] text-sky">
                  {current.metric}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-snow/80">{current.defenseDetail}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-6 text-center text-xs tracking-wide text-snow/55">
        All attack-and-defense scenarios shown above are illustrative simulations of Threatitect capabilities.
      </p>
    </Section>
  );
}
