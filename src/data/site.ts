/**
 * Global profile information.
 * Edit this file to change your name, headline, links and contact details.
 */
export const site = {
  name: 'Motawash Semeen Chowdhury',
  shortName: 'MS Chowdhury',
  initials: 'MS',
  role: 'Software Engineer',
  company: 'Business Automation Ltd.',
  location: 'Dhaka, Bangladesh',
  email: 'semeen.chowdhury@gmail.com',
  available: true,
  headline: 'I build dependable web platforms for government and business.',
  intro:
    'Full-stack engineer working with Laravel, Vue and MySQL. At Business Automation I help build and maintain the digital service platforms that Bangladeshi public agencies such as BIDA, BHTPA and a2i use every day.',
  description:
    'Motawash Semeen Chowdhury is a Dhaka-based software engineer building Laravel and Vue applications, including e-government platforms for BIDA, BHTPA, BanglaBiz, a2i, BSCIC and the SDG Tracker.',
  resume: 'resume.pdf',
  /**
   * Optional: paste a Formspree (https://formspree.io) or similar endpoint here
   * to receive contact-form messages by email. Left empty, the form opens the
   * visitor's email app with the message pre-filled instead.
   */
  formEndpoint: '',
  socials: {
    github: 'https://github.com/Motawash-Semeen',
    linkedin: 'https://www.linkedin.com/in/motawash/',
  },
  stats: [
    { value: '4+', label: 'Years building for the web' },
    { value: '6+', label: 'National e-government platforms' },
    { value: '45+', label: 'Public repositories' },
  ],
} as const;

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const;
