import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { FiActivity, FiEye, FiLock, FiMail, FiPause, FiPlay, FiShield } from 'react-icons/fi';
import Mark from '../layout/Mark';
import Button from '../ui/Button';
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
    status: 'Entry vector hardened',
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
    status: 'Session revoked in real time',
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
    status: 'Workload isolated',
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
    status: 'Governed & audit-ready',
    metric: 'Darkweb Intel · ISO 27001 · SOC 2',
    icon: FiEye,
  },
];

const CYCLE_MS = 5500;

/** Interactive cybersecurity attack-to-defense simulation with protection shield centerpiece. */
export default function ThreatDefense() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const containerRef = useRef(null);
  const shieldRef = useRef(null);
  const inView = useInView(containerRef, { amount: 0.25 });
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
        <div className="order-2 flex flex-col gap-3 lg:order-1">
          <div className="mb-1 flex items-center justify-between gap-2 text-xs font-medium tracking-wide text-sky">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${playing && !reduce ? 'animate-pulse bg-cobalt' : 'bg-snow/40'}`} />
              {playing && !reduce ? 'Live threat simulation' : 'Simulation paused'}
            </span>
            {/* Label and icon both describe the action the button will take. */}
            <Button type="button" variant="light" size="sm" onClick={() => setPlaying((p) => !p)} className="min-h-11">
              {playing ? <FiPause size={14} aria-hidden="true" /> : <FiPlay size={14} aria-hidden="true" />}
              {playing ? 'Pause' : 'Resume'}
            </Button>
          </div>

          {scenarios.map((item, idx) => {
            const selected = idx === active;
            const Icon = item.icon;
            return (
              <div key={item.id} className="relative">
              <Button
                type="button"
                variant="control"
                size="none"
                aria-pressed={selected}
                onClick={() => {
                  setActive(idx);
                  setPlaying(false);
                }}
                className={`group relative flex w-full overflow-hidden rounded-2xl border p-4 text-left text-snow transition-all duration-300 sm:p-5 ${
                  selected
                    ? 'border-cobalt/70 bg-navy shadow-[0_20px_50px_-24px_rgba(0,102,255,0.75)]'
                    : 'border-snow/10 bg-snow/[0.03] hover:border-snow/25 hover:bg-snow/[0.06]'
                }`}
              >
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
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-sky">Stage {item.code}</span>
                      <span aria-hidden="true" className="text-snow/60">·</span>
                      <span className="font-mono text-snow/60">{item.time}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-snow sm:text-lg">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-snow/80">{item.threat}</p>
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
              </Button>
              {selected && (
                <>
                  {/* Connector from the active stage to the visualisation (desktop two-column layout) */}
                  <span aria-hidden="true" className="pointer-events-none absolute -right-6 top-1/2 hidden h-px w-6 bg-cobalt/60 lg:block" />
                  <span aria-hidden="true" className="pointer-events-none absolute -right-[0.4rem] top-1/2 hidden h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-cobalt bg-navy lg:block" />
                </>
              )}
              </div>
            );
          })}
        </div>

        {/* Cinematic Radar & Protection Shield HUD (first on mobile so users see animation immediately) */}
        <div className="glass-navy order-1 relative flex min-h-[23rem] flex-col justify-between overflow-hidden rounded-3xl p-4 sm:min-h-[26rem] sm:p-8 lg:order-2">
          <div className="cyber-grid-dark pointer-events-none absolute inset-0 opacity-45" />

          {/* Top Telemetry Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-snow/10 pb-3 sm:pb-4">
            <div className="flex items-center gap-2">
              <FiShield aria-hidden="true" className="shrink-0 text-cobalt" />
              <span className="font-display text-xs font-semibold tracking-wide text-snow">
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
                className="inline-flex items-center gap-1.5 rounded-full border border-cobalt/50 bg-cobalt/15 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-sky sm:gap-2 sm:px-3 sm:text-xs"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                {current.status}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Mobile quick stage switcher so users can jump stages right inside the HUD */}
          <div className="relative z-10 mt-3 flex items-center justify-between gap-2 lg:hidden">
            <div className="flex items-center gap-1.5" role="group" aria-label="Select simulation stage">
              {scenarios.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Stage ${s.code}: ${s.title}`}
                  aria-pressed={idx === active}
                  onClick={() => {
                    setActive(idx);
                    setPlaying(false);
                  }}
                  className={`flex h-9 min-w-[2.5rem] items-center justify-center rounded-full border px-2.5 font-mono text-[11px] font-semibold transition-colors ${
                    idx === active
                      ? 'border-cobalt bg-cobalt text-snow'
                      : 'border-snow/10 bg-snow/[0.03] text-snow/80 hover:border-snow/25 hover:bg-snow/[0.06]'
                  }`}
                >
                  {s.code}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-sky">{current.code} / 0{scenarios.length}</span>
          </div>

          {/* Interactive Tactical Canvas + Protection Shield Silhouette */}
          <div className="relative my-2 flex min-h-[13.5rem] flex-1 items-center justify-center sm:my-4 sm:min-h-[19rem]">
            <ThreatDefenseCanvas stage={active} target={shieldRef} />
            <motion.div
              ref={shieldRef}
              key={`shield-${active}`}
              initial={reduce ? false : { scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative z-10 flex h-24 w-20 items-center justify-center sm:h-32 sm:w-28"
              style={{ filter: 'drop-shadow(0 0 28px rgba(0, 102, 255, 0.55))' }}
            >
              <svg
                viewBox="0 0 120 138"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
                <defs>
                  <radialGradient id="shield-core-grad" cx="50%" cy="42%" r="60%">
                    <stop offset="0%" stopColor="#0A2540" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#051629" stopOpacity="0.96" />
                  </radialGradient>
                </defs>
                {/* Outer Protection Shield Silhouette */}
                <path
                  d="M60 4 L112 22 V66 C112 98 89 122 60 134 C31 122 8 98 8 66 V22 L60 4 Z"
                  fill="url(#shield-core-grad)"
                  stroke="#0066FF"
                  strokeWidth="2.5"
                />
                {/* Inner Tactical Bevel */}
                <path
                  d="M60 13 L103 28 V66 C103 93 84 114 60 124 C36 114 17 93 17 66 V28 L60 13 Z"
                  stroke="#7FB0FF"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
              </svg>
              <Mark onDark className="relative z-10 h-8 w-auto -translate-y-1.5 sm:h-9" />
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
              className="relative z-10 rounded-2xl border border-snow/15 bg-navy/85 p-4 backdrop-blur-md sm:p-5"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CurrentIcon aria-hidden="true" className="shrink-0 text-cobalt" />
                  <h4 className="font-display text-sm font-semibold text-snow sm:text-base">{current.defenseTitle}</h4>
                </div>
                <span className="rounded-full border border-snow/15 bg-snow/[0.06] px-2.5 py-1 font-mono text-xs text-sky">
                  {current.metric}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-snow/80 sm:mt-2.5 sm:text-sm">{current.defenseDetail}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-6 text-center text-xs tracking-wide text-snow/60">
        All attack-and-defense scenarios shown above are illustrative simulations of Threatitect capabilities.
      </p>
    </Section>
  );
}
