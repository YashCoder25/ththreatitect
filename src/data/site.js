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
  ['top', 'Home'], ['film', 'Threats'], ['about', 'About'], ['solutions', 'Solutions'],
  ['features', 'Features'], ['technology', 'Technology'], ['contact', 'Contact'],
].map(([id, label]) => ({ id, label }));

// TODO: replace with your real contact details and profiles.
export const contact = {
  email: 'hello@threatitect.com',
  phone: '',
  location: 'India · serving clients worldwide',
};

// Add your real profile URLs here; only configured links are shown.
export const socials = [
  { label: 'LinkedIn', href: '', icon: FiLinkedin },
  { label: 'X (Twitter)', href: '', icon: FiTwitter },
  { label: 'GitHub', href: '', icon: FiGithub },
  { label: 'Email', href: `mailto:${contact.email}`, icon: FiMail },
].filter((s) => s.href);
