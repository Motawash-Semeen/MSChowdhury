/**
 * Global profile information.
 * Edit this file to change your name, headline, links and contact details.
 */
export const site = {
  name: 'Motawash Semeen Chowdhury',
  shortName: 'MS Chowdhury',
  initials: 'MS',
  role: 'Software Engineer',
  /** Job title at your current company (shown in the hero status line) */
  jobTitle: 'Programmer',
  company: 'Business Automation Ltd.',
  location: 'Dhaka, Bangladesh',
  email: 'semeen.chowdhury@gmail.com',
  available: true,
  headline: 'I build dependable web platforms for government and business.',
  intro:
    'Full-stack engineer working with Laravel, Python and MySQL. At Business Automation I help build and maintain the digital service platforms that Bangladeshi public agencies such as BIDA, BHTPA and a2i use every day.',
  description:
    'Motawash Semeen Chowdhury is a Dhaka-based software engineer building Laravel and Python applications, including e-government platforms for BIDA, BHTPA, BanglaBiz, a2i, BSCIC and the SDG Tracker.',
  resume: 'resume.pdf',
  /** File name visitors get when they download the CV */
  resumeFileName: 'Motawash_Semeen_CV.pdf',
  /**
   * Contact-form delivery via FormSubmit (https://formsubmit.co): free, no account
   * or API key. Messages are emailed to the address after /ajax/.
   * The very first message triggers a one-time "Activate form" email to that inbox;
   * click the link in it and every later message is delivered.
   * Tip: after activating, FormSubmit emails you a random alias you can use in place
   * of the address here, so the address is not visible in the page source.
   * Set to '' to fall back to opening the visitor's email app instead.
   */
  formEndpoint: 'https://formsubmit.co/ajax/semeen.chowdhury@gmail.com',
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
