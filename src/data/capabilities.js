export const capabilities = [
  {
    group: 'Technology',
    items: ['Secure software development', 'Secure SDLC', 'Web applications', 'Product engineering'],
  },
  {
    group: 'Offensive security',
    items: ['Vulnerability assessment', 'Penetration testing', 'Application security testing', 'Network testing'],
  },
  {
    group: 'Defence & intelligence',
    items: ['Managed SOC', '24/7 monitoring', 'Incident escalation', 'Dark web monitoring'],
  },
  {
    group: 'Governance, risk & compliance',
    items: ['ISO 27001 consulting', 'SOC 2 readiness', 'Virtual CISO', 'Risk assessment'],
  },
];

// Shown in the scrolling band; reuses the same vocabulary.
export const marqueeTerms = capabilities.flatMap((c) => c.items);
