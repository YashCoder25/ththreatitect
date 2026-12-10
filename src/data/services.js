import { FiCode, FiCrosshair, FiActivity, FiEye, FiAward, FiCheckSquare, FiUserCheck } from 'react-icons/fi';

export const services = [
  {
    id: 'secure-development',
    span: 4, // columns on a 6-column desktop grid
    title: 'Secure software development',
    summary: 'Custom software built by engineers who think like attackers, with threat modelling and code review in every sprint.',
    tags: ['Technology', 'Secure SDLC'],
    icon: FiCode,
  },
  {
    id: 'vapt',
    span: 2, // columns on a 6-column desktop grid
    title: 'VAPT',
    summary: 'Vulnerability assessment and penetration testing across applications, APIs and infrastructure, with fixes ranked by real risk.',
    tags: ['Cybersecurity', 'Offensive'],
    icon: FiCrosshair,
  },
  {
    id: 'soc',
    span: 2, // columns on a 6-column desktop grid
    title: '24/7 SOC monitoring',
    summary: 'A managed security operations centre watching your environment around the clock and escalating what matters.',
    tags: ['Cybersecurity', 'Managed SOC'],
    icon: FiActivity,
  },
  {
    id: 'darkweb',
    span: 2, // columns on a 6-column desktop grid
    title: 'Darkweb intelligence',
    summary: 'Monitoring for leaked credentials, data and mentions of your brand across darkweb sources.',
    tags: ['Cybersecurity', 'Intelligence'],
    icon: FiEye,
  },
  {
    id: 'iso27001',
    span: 2, // columns on a 6-column desktop grid
    title: 'ISO 27001 consulting',
    summary: 'Gap assessment, ISMS design and audit preparation to reach ISO 27001 certification.',
    tags: ['GRC', 'Certification'],
    icon: FiAward,
  },
  {
    id: 'soc2',
    span: 3, // columns on a 6-column desktop grid
    title: 'SOC 2 readiness',
    summary: 'Controls, evidence and policies mapped to the Trust Services Criteria before your auditor arrives.',
    tags: ['GRC', 'Audit'],
    icon: FiCheckSquare,
  },
  {
    id: 'vciso',
    span: 3, // columns on a 6-column desktop grid
    title: 'Virtual CISO',
    summary: 'Senior security leadership on demand: strategy, board reporting and a roadmap your team can execute.',
    tags: ['GRC', 'Leadership'],
    icon: FiUserCheck,
  },
];
