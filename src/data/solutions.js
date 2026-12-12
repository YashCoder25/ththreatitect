import { FiCrosshair, FiEye, FiAlertTriangle, FiAward, FiActivity, FiUsers, FiCode } from 'react-icons/fi';

// `services` ids refer to services.js, so only existing offerings are claimed.
export const solutions = [
  { title: 'Cybersecurity Assessment', icon: FiCrosshair, services: ['vapt'], text: 'Test applications, APIs and infrastructure the way an attacker would.' },
  { title: 'Threat Intelligence', icon: FiEye, services: ['darkweb'], text: 'Learn when your credentials, data or brand surface on the dark web.' },
  { title: 'Risk Management', icon: FiAlertTriangle, services: ['vciso'], text: 'Assess risk, set priorities and give leadership a roadmap.' },
  { title: 'Governance, Risk & Compliance', icon: FiAward, services: ['iso27001', 'soc2'], text: 'Build the policies, controls and evidence auditors ask for.' },
  { title: 'Security Monitoring', icon: FiActivity, services: ['soc'], text: 'Round-the-clock watch over your environment, with escalation.' },
  { title: 'Security Awareness', icon: FiUsers, services: [], planned: true, text: 'Training that helps your people spot and report threats.' },
  { title: 'Secure Software Development', icon: FiCode, services: ['secure-development'], wide: true, text: 'Software designed with threat modelling and code review from the first sprint.' },
];
