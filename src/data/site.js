import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';

export const site = {
  name: 'Threatitect',
  tagline: 'Offensive Minds. Safer Tomorrows.',
  description:
    'Threatitect is an integrated Technology, Cybersecurity and GRC company. Secure software development, VAPT, 24/7 SOC monitoring, darkweb intelligence and ISO 27001 / SOC 2 readiness — for India and international markets.',
  rotatingPromises: ['Build with confidence.', 'Defend with intelligence.', 'Govern with clarity.'],
  markets: 'India and international markets',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'projects', label: 'Services' },
  { id: 'experience', label: 'Approach' },
  { id: 'contact', label: 'Contact' },
];

// TODO: replace with your real contact details and profiles.
export const contact = {
  email: 'hello@threatitect.com',
  phone: '',
  location: 'India · serving clients worldwide',
};

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FiLinkedin },
  { label: 'X (Twitter)', href: 'https://x.com/', icon: FiTwitter },
  { label: 'GitHub', href: 'https://github.com/', icon: FiGithub },
  { label: 'Email', href: `mailto:${contact.email}`, icon: FiMail },
];
