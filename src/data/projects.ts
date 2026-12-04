/* ------------------------------------------------------------------ */
/*  Professional work — e-government & enterprise platforms            */
/* ------------------------------------------------------------------ */

export interface ClientProject {
  /** Short code shown large on the card, e.g. "BIDA" */
  code: string;
  /** Product / platform name */
  name: string;
  /** Organisation the platform was built for */
  client: string;
  /** One or two sentences shown on the card */
  summary: string;
  /** Bullet points shown in the case-study dialog */
  highlights: string[];
  /** What you personally did */
  role: string;
  stack: string[];
  /** Public URL of the platform (optional) */
  url?: string;
  /** Hue (0–360) used for the generated card artwork */
  hue: number;
  year: string;
}

/**
 * To add a project, copy one object below and edit it.
 * Order here = order on the page.
 */
export const clientProjects: ClientProject[] = [
  {
    code: 'BIDA',
    name: 'One Stop Service Platform',
    client: 'Bangladesh Investment Development Authority',
    summary:
      'Online service portal where local and foreign investors apply for registrations, permits and approvals without visiting an office.',
    highlights: [
      'Multi-step online application flows for investor services',
      'Role-based desks for officers to review, forward and approve applications',
      'Document upload, verification and certificate generation',
      'Payment and status-tracking integration for applicants',
    ],
    role: 'Full-stack development: new service modules, feature enhancements and production bug fixes.',
    stack: ['Laravel', 'PHP', 'MySQL', 'jQuery', 'Bootstrap'],
    url: 'https://bidaquickserv.org',
    hue: 152,
    year: '2024 — Present',
  },
  {
    code: 'BHTPA',
    name: 'Hi-Tech Park Service Portal',
    client: 'Bangladesh Hi-Tech Park Authority',
    summary:
      'Digital services for companies investing in Bangladesh’s hi-tech parks, from space allocation to licensing and compliance.',
    highlights: [
      'Investor onboarding and application processing workflows',
      'Officer dashboards with approval pipelines and reporting',
      'Notifications for applicants at every stage of a request',
    ],
    role: 'Built and maintained application modules, approval workflows and reports.',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    url: 'https://bhtpa.gov.bd',
    hue: 212,
    year: '2024 — Present',
  },
  {
    code: 'a2i',
    name: 'Aspire to Innovate Platforms',
    client: 'a2i — ICT Division, Government of Bangladesh',
    summary:
      'Citizen-facing and internal tools under the national a2i programme for digitising public services.',
    highlights: [
      'Feature development on citizen-service web applications',
      'Integration with government data sources and APIs',
      'Performance and usability improvements across modules',
    ],
    role: 'Developed features and integrations as part of the delivery team.',
    stack: ['Laravel', 'Vue.js', 'MySQL', 'REST APIs'],
    url: 'https://a2i.gov.bd',
    hue: 18,
    year: '2024 — Present',
  },
  {
    code: 'BCSIS',
    name: 'BCSIS Information System',
    client: 'Government of Bangladesh',
    summary:
      'Centralised information system for managing records, applications and reporting across departments.',
    highlights: [
      'Record management with granular role-based access',
      'Search, filtering and exportable reports for administrators',
      'Data-entry forms with server-side validation',
    ],
    role: 'Implemented modules, reports and validation logic.',
    stack: ['Laravel', 'PHP', 'MySQL', 'jQuery'],
    hue: 266,
    year: '2024 — Present',
  },
  {
    code: 'SDG',
    name: 'SDG Tracker',
    client: 'Bangladesh SDG Tracker',
    summary:
      'Data platform that tracks Bangladesh’s progress on the UN Sustainable Development Goals through indicators, datasets and visualisations.',
    highlights: [
      'Indicator data management for the 17 SDGs',
      'Charts and dashboards for national and regional progress',
      'Admin tools for data providers to submit and update datasets',
    ],
    role: 'Worked on data-management features, dashboards and fixes.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Chart.js'],
    url: 'https://sdg.gov.bd',
    hue: 196,
    year: '2024 — Present',
  },
];

/* ------------------------------------------------------------------ */
/*  Personal & open-source projects                                    */
/* ------------------------------------------------------------------ */

export type ProjectCategory = 'Laravel' | 'Vue' | 'DevOps' | 'Frontend';

export interface Project {
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  repo?: string;
  live?: string;
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/Motawash-Semeen/${repo}`;

export const projects: Project[] = [
  {
    title: 'Support Desk',
    description:
      'Support-ticket and SLA management system with queued notifications, SLA timers and a full test suite.',
    category: 'Laravel',
    tags: ['Laravel 12', 'MySQL 8', 'Redis', 'Tailwind', 'Pest'],
    repo: gh('support-desk'),
    featured: true,
  },
  {
    title: 'Laravel Error Reporter',
    description:
      'Open-source Laravel package that reports exceptions to Discord, Slack and email so teams hear about bugs first.',
    category: 'Laravel',
    tags: ['Laravel', 'Package', 'MIT'],
    repo: gh('laravel-error-reporter'),
    featured: true,
  },
  {
    title: 'CI/CD Pipeline',
    description:
      'Automated build, test and deploy pipeline for a Vue application using GitHub Actions.',
    category: 'DevOps',
    tags: ['GitHub Actions', 'Vue', 'Docker'],
    repo: gh('CI-CD-Pipeline-Project'),
    featured: true,
  },
  {
    title: '3-Tier App on AWS EC2',
    description:
      'Web, application and database tiers deployed and networked on AWS EC2 with security groups.',
    category: 'DevOps',
    tags: ['AWS', 'EC2', 'Linux'],
    repo: gh('3-Tier-Application-Deployment-on-AWS-EC2'),
  },
  {
    title: 'Nginx Reverse Proxy + SSL',
    description: 'Nginx web server configured with HTTPS certificates and reverse proxying to app servers.',
    category: 'DevOps',
    tags: ['Nginx', 'SSL', 'Linux'],
    repo: gh('Nginx-Web-Server-with-HTTPS-SSL-Reverse-Proxy'),
  },
  {
    title: 'Docker Networking on EC2',
    description: 'Docker installation, container networking and service isolation on AWS EC2.',
    category: 'DevOps',
    tags: ['Docker', 'AWS'],
    repo: gh('Docker-Installation-and-Networking-on-AWS-EC2'),
  },
  {
    title: 'E-commerce Platform',
    description:
      'Full e-commerce build with catalogue management, cart, checkout and order tracking.',
    category: 'Laravel',
    tags: ['Laravel', 'MySQL', 'jQuery'],
    repo: gh('ecom-laravel'),
  },
  {
    title: 'Laravel Reverb Realtime',
    description: 'Real-time broadcasting with Laravel Reverb WebSockets.',
    category: 'Laravel',
    tags: ['Laravel', 'Reverb', 'WebSockets'],
    repo: gh('Laravel-Reverb'),
  },
  {
    title: 'Circugo',
    description: 'Video-streaming website with content library, categories and user accounts.',
    category: 'Laravel',
    tags: ['Laravel', 'MySQL', 'jQuery'],
    repo: gh('circugo'),
  },
  {
    title: 'Parking Management',
    description:
      'Find and book parking spaces with availability updates and admin tools for lot owners.',
    category: 'Laravel',
    tags: ['Laravel', 'MySQL', 'JavaScript'],
    repo: gh('Parking-Website'),
  },
  {
    title: 'Event Management System',
    description: 'Event creation, registration and attendee management with AJAX-driven UI.',
    category: 'Laravel',
    tags: ['PHP', 'AJAX', 'MySQL'],
    repo: gh('Event-Management-System'),
  },
  {
    title: 'Vue E-commerce',
    description: 'Storefront built with Vue 3 Composition API, cart state and product filtering.',
    category: 'Vue',
    tags: ['Vue 3', 'Composition API'],
    repo: gh('vue-basic-ecommerce'),
  },
  {
    title: 'Vue Blog',
    description: 'Blog-posting app built with the Vue 3 Composition API.',
    category: 'Vue',
    tags: ['Vue 3', 'JavaScript'],
    repo: gh('Basic-Vue'),
  },
  {
    title: 'PHP CMS & Blog',
    description:
      'Raw PHP + MySQL blogging CMS with authentication, roles, comments, likes and search.',
    category: 'Laravel',
    tags: ['PHP 8', 'MySQL', 'Auth'],
    repo: gh('CMS-PHP'),
  },
  {
    title: 'Shopwise',
    description: 'Clean, responsive e-commerce storefront design.',
    category: 'Frontend',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    repo: gh('Shopwise'),
    live: 'https://motawash-semeen.github.io/Shopwise/',
  },
  {
    title: 'Tailwind Blog Template',
    description: 'Ten-plus page responsive blogging template built with Tailwind CSS.',
    category: 'Frontend',
    tags: ['Tailwind CSS', 'HTML'],
    repo: gh('Blog-Post-tamplate'),
    live: 'https://preview-msblog.netlify.app/',
  },
];

export const projectCategories: ProjectCategory[] = ['Laravel', 'Vue', 'DevOps', 'Frontend'];
