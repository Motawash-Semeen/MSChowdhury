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
   * Contact form delivery via Web3Forms (https://web3forms.com): free, 250 messages/month.
   * Get a key: enter your email on web3forms.com and the access key is emailed to you.
   * Messages are delivered to the email you used to create the key.
   * The key is designed to be public, so it is safe to keep in this file.
   * Leave empty and the form opens the visitor's email app instead.
   */
  web3formsKey: '6babdbd6-b2b5-4669-9470-fa6c094b7a1d',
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
