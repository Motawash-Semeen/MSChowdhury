import type { ImageMetadata } from 'astro';
import responsiveCert from '@/assets/certificates/responsive-web-design.png';
import icpcCert from '@/assets/certificates/icpc.png';
import fullstackCert from '@/assets/certificates/fullstack-js.png';
import oopCert from '@/assets/certificates/oop.png';
import wordpressCert from '@/assets/certificates/wordpress.png';
import ferdousur from '@/assets/people/ferdousur-rahman.jpg';
import mahadi from '@/assets/people/hasan-mahadi.png';

/* ---------------------------- Experience ---------------------------- */

export interface Role {
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
  stack: string[];
}

export const experience: Role[] = [
  {
    title: 'Software Engineer',
    company: 'Business Automation Ltd.',
    companyUrl: 'https://ba-systems.com',
    location: 'Mirpur DOHS, Dhaka',
    period: 'Jan 2024 — Present',
    current: true,
    points: [
      'Develop and maintain national e-government platforms for BIDA, BHTPA, a2i, BCSIS and the SDG Tracker.',
      'Ship new service modules end-to-end: database design, Laravel back end, and responsive front end.',
      'Investigate and resolve production issues across high-traffic public services.',
      'Collaborate with QA, business analysts and government stakeholders on requirements and releases.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Vue.js', 'jQuery', 'Git'],
  },
  {
    title: 'Freelance Front-end Developer',
    company: 'Fiverr',
    location: 'Remote',
    period: '2022 — 2023',
    points: [
      'Designed and built responsive websites and landing pages for international clients.',
      'Converted designs into pixel-accurate, cross-browser HTML, CSS and JavaScript.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Tailwind'],
  },
];

/* ----------------------------- Education ---------------------------- */

export const education = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    school: 'Daffodil International University',
    period: '2020 — 2024',
  },
  {
    degree: 'Higher Secondary Certificate',
    school: 'Cambrian College, Dhaka',
    period: '2017 — 2018',
  },
];

export const training = [
  { name: 'PHP with Laravel Framework', org: 'BASIS SEIP · PencilBox', year: '2023' },
  { name: 'Full-Stack JavaScript', org: 'MSB Academy', year: '2022' },
  { name: 'Responsive Web Design', org: 'Creative IT Institute', year: '2021' },
];

/* ------------------------------ Skills ------------------------------ */

export const skills = [
  {
    group: 'Back end',
    items: ['PHP 8', 'Laravel', 'REST APIs', 'Queues & Jobs', 'Pest / PHPUnit', 'Laravel Reverb'],
  },
  {
    group: 'Front end',
    items: ['JavaScript', 'Vue 3', 'React', 'Blade', 'Tailwind CSS', 'Bootstrap', 'jQuery'],
  },
  {
    group: 'Data',
    items: ['MySQL', 'Redis', 'Query optimisation', 'Eloquent ORM'],
  },
  {
    group: 'DevOps & tools',
    items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'AWS EC2', 'Nginx', 'Linux'],
  },
] as const;

/* --------------------------- Certificates --------------------------- */

export interface Certificate {
  title: string;
  issuer: string;
  image: ImageMetadata;
}

export const certificates: Certificate[] = [
  { title: 'Responsive Web Design', issuer: 'Creative IT Institute', image: responsiveCert },
  { title: 'Full-Stack JavaScript', issuer: 'MSB Academy', image: fullstackCert },
  { title: 'ICPC Preliminary — 121st place', issuer: 'ICPC Dhaka Regional', image: icpcCert },
  { title: 'Thinking in OOP', issuer: 'Online course', image: oopCert },
  { title: 'WordPress Theme Customization', issuer: 'Online course', image: wordpressCert },
];

/* --------------------------- Testimonials --------------------------- */

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  url?: string;
  avatar?: ImageMetadata;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'As one of his academic teachers, I know he is a dedicated and talented person who is genuinely good at web development. I wish him a bright future.',
    name: 'Ferdousur Rahman',
    title: 'Owner, Appilix Softwares',
    url: 'https://www.linkedin.com/in/frsarker/',
    avatar: ferdousur,
  },
  {
    quote: 'One of the best students I have known — dedicated and endlessly curious.',
    name: 'Md. Hasan Mahadi (Tomal)',
    title: 'Project Leader, BitBirds',
    url: 'https://www.facebook.com/md.hasan.mahadi',
    avatar: mahadi,
  },
  {
    quote: 'He did his work professionally. I love his work and hope to work with him again soon.',
    name: 'Md. Mahfuzur Rahman',
    title: 'Software Engineer, DIU',
  },
];
