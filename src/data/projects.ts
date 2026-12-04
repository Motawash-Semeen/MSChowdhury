import type { ImageMetadata } from 'astro';
import supportDesk from '@/assets/projects/support-desk.webp';
import cicd from '@/assets/projects/cicd-pipeline.webp';
import aws3Tier from '@/assets/projects/aws-3-tier.webp';
import circugo from '@/assets/projects/circugo.webp';
import laravelEcommerce from '@/assets/projects/laravel-ecommerce.webp';
import phpCms from '@/assets/projects/php-cms.webp';
import shopwise from '@/assets/projects/shopwise.webp';
import tailwindBlog from '@/assets/projects/tailwind-blog.webp';
import essence from '@/assets/projects/essence.webp';
import gymnasium from '@/assets/projects/gymnasium.webp';
import hardRock from '@/assets/projects/hard-rock.webp';
import simpleBlog from '@/assets/projects/simple-blog.webp';
import speedTyper from '@/assets/projects/speed-typer.webp';
import bidaLogo from '@/assets/work/bida.webp';
import bhtpaLogo from '@/assets/work/bhtpa.webp';
import a2iLogo from '@/assets/work/a2i.webp';
import sdgShot from '@/assets/work/sdg.webp';
import bscicLogo from '@/assets/work/bscic.webp';
import banglabizLogo from '@/assets/work/banglabiz.webp';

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
  /** Logo or screenshot (optional — falls back to generated artwork) */
  image?: ImageMetadata;
  /** Set true when `image` is a logo: shown clean, without the dark overlay and code label */
  logo?: boolean;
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
      'Enterprise investment-services portal where investors apply for registrations, permits and approvals online, with automated data exchange and ML-service APIs.',
    highlights: [
      'Python integration services that exchange data both ways with the MOHA (Ministry of Home Affairs) project',
      'REST API endpoints that let an internal machine-learning service ingest, process and return data',
      'Automated Laravel task schedulers for recurring version updates and background service jobs',
      'Secure APIs hardened against the OWASP Top Ten and passed VAPT security testing',
      'Optimised MySQL schemas and Redis caching to cut query times',
    ],
    role: 'Full-stack development from requirement analysis to deployment: integrations, APIs, schedulers and new features.',
    stack: ['Laravel', 'PHP', 'Python', 'MySQL', 'Redis', 'REST APIs'],
    url: 'https://bidaquickserv.org',
    image: bidaLogo,
    logo: true,
    hue: 152,
    year: '2024 — Present',
  },
  {
    code: 'BHTPA',
    name: 'One Stop Service Portal',
    client: 'Bangladesh Hi-Tech Park Authority',
    summary:
      'Digital services for companies investing in Bangladesh’s hi-tech parks, from space allocation to licensing and compliance.',
    highlights: [
      'Automated Laravel task schedulers for recurring version updates and background jobs',
      'Investor onboarding and application processing workflows',
      'Officer dashboards with approval pipelines and reporting',
    ],
    role: 'Built automated update scheduling and maintained application modules and approval workflows.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Redis'],
    url: 'https://ossbhtpa.gov.bd',
    image: bhtpaLogo,
    logo: true,
    hue: 212,
    year: '2024 — Present',
  },
  {
    code: 'BanglaBiz',
    name: 'National Single Digital Gateway',
    client: 'BIDA × JICA — Government of Bangladesh',
    summary:
      'One portal for investors and businesses: approvals from multiple agencies, sector guidance and single sign-on into each agency’s One Stop Service.',
    highlights: [
      'Unified entry point for business services from BIDA, BEZA, BEPZA, BHTPA, BSCIC and more',
      'Single sign-on between BanglaBiz and agency OSS systems',
      'Integrated approvals such as registrations and clearances',
      '“Know Your Approvals” guidance for sector-specific requirements',
    ],
    role: 'Worked on integrations between BanglaBiz and agency OSS platforms, plus feature development.',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'SSO'],
    url: 'https://banglabiz.gov.bd',
    image: banglabizLogo,
    logo: true,
    hue: 160,
    year: '2025 — Present',
  },
  {
    code: 'a2i',
    name: 'A2i Dashboard',
    client: 'a2i — ICT Division, Government of Bangladesh',
    summary:
      'Analytics dashboard for government digital services, kept in sync with other services through a Flask API and RabbitMQ.',
    highlights: [
      'Python Flask API that publishes and consumes data via RabbitMQ',
      'Asynchronous synchronisation between the dashboard and connected services',
      'Version updates and new functionality across dashboard modules',
    ],
    role: 'Built the Flask/RabbitMQ sync service and delivered version updates and new features.',
    stack: ['Python', 'Flask', 'RabbitMQ', 'Laravel', 'MySQL'],
    url: 'https://uat-dashboard.a2i.gov.bd',
    image: a2iLogo,
    logo: true,
    hue: 18,
    year: '2024 — Present',
  },
  {
    code: 'BSCIC',
    name: 'Online Service Platform',
    client: 'Bangladesh Small and Cottage Industries Corporation',
    summary:
      'Digital services for small and cottage industry entrepreneurs: registrations, industrial-estate plot applications and support services, online.',
    highlights: [
      'Online application and tracking for entrepreneur services',
      'Officer desks to review, forward and approve applications',
      'Document upload and certificate generation',
      'Reports for administrators across regional offices',
    ],
    role: 'Developed service modules, approval workflows and production fixes.',
    stack: ['Laravel', 'PHP', 'MySQL', 'jQuery'],
    url: 'https://bscic.gov.bd',
    image: bscicLogo,
    logo: true,
    hue: 232,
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
    image: sdgShot,
    hue: 196,
    year: '2024 — Present',
  },
];

/* ------------------------------------------------------------------ */
/*  Personal & open-source projects                                    */
/* ------------------------------------------------------------------ */

export type ProjectCategory = 'Laravel' | 'PHP' | 'Vue' | 'DevOps' | 'Frontend';

/**
 * Every project gets an image. Use `image` for a real screenshot, or
 * `code` for projects with no UI (packages, servers) — the card then shows
 * a code window with these lines instead.
 */
export interface Project {
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  repo?: string;
  live?: string;
  image?: ImageMetadata;
  code?: { file: string; lines: string[] };
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/Motawash-Semeen/${repo}`;
const pages = (repo: string) => `https://motawash-semeen.github.io/${repo}/`;

export const projects: Project[] = [
  // ---------- Featured ----------
  {
    title: 'Support Desk',
    description:
      'Ticket and SLA management: customers open tickets, agents work them, and every deadline is counted in business hours with auto-assignment, escalation and notifications.',
    category: 'Laravel',
    tags: ['Laravel 12', 'MySQL 8', 'Redis queues', 'Tailwind', 'Alpine', 'Pest'],
    repo: gh('support-desk'),
    image: supportDesk,
    featured: true,
  },
  {
    title: 'Laravel Error Reporter',
    description:
      'Open-source Composer package that sends instant exception alerts from Laravel apps to Discord, Slack and email.',
    category: 'Laravel',
    tags: ['Laravel', 'Composer package', 'Packagist', 'MIT'],
    repo: gh('laravel-error-reporter'),
    code: {
      file: 'terminal',
      lines: [
        '$ composer require msemeen/laravel-error-reporter',
        '$ php artisan vendor:publish --tag=error-reporter',
        '',
        '# .env',
        'ERROR_REPORTER_CHANNELS=discord,slack,mail',
        '',
        '✔ Exception reported to #alerts in 312ms',
      ],
    },
    featured: true,
  },
  {
    title: 'Multi-shop E-commerce',
    description:
      'Admins manage shops and a shared catalogue; shop owners sell catalogue products at their own prices; customers browse only active shops.',
    category: 'Laravel',
    tags: ['Laravel 12', 'Vue 3', 'Inertia.js', 'Tailwind', 'MySQL'],
    repo: gh('E-commerce-Platform'),
    code: {
      file: 'routes/web.php',
      lines: [
        "Route::middleware(['auth', 'role:owner'])",
        "    ->prefix('shop')->group(function () {",
        "        Route::get('/catalog', [CatalogController::class, 'index']);",
        "        Route::post('/products', [ShopProductController::class, 'store']);",
        '    });',
        '',
        "Inertia::render('Shop/Products', [...]);",
      ],
    },
    featured: true,
  },
  {
    title: 'CI/CD Pipeline',
    description:
      'Automated CI pipeline for a Vue 3 app using GitHub Actions and a self-hosted runner: install, build, verify and publish on every push.',
    category: 'DevOps',
    tags: ['GitHub Actions', 'Self-hosted runner', 'Vue 3', 'Node.js'],
    repo: gh('CI-CD-Pipeline-Project'),
    image: cicd,
    featured: true,
  },
  {
    title: '3-Tier App on AWS EC2',
    description:
      'BMI & health tracker deployed as separate web, API and PostgreSQL tiers on AWS EC2, with private networking between them.',
    category: 'DevOps',
    tags: ['AWS EC2', 'PostgreSQL', 'Nginx', 'Linux'],
    repo: gh('3-Tier-Application-Deployment-on-AWS-EC2'),
    image: aws3Tier,
    featured: true,
  },
  {
    title: 'Laravel Live Chat',
    description:
      'Real-time chat app: messages are broadcast through Laravel Reverb WebSockets and pushed instantly to every client with Laravel Echo.',
    category: 'Laravel',
    tags: ['Laravel 12', 'Reverb', 'Echo', 'WebSockets'],
    repo: gh('Laravel-Reverb'),
    code: {
      file: 'terminal',
      lines: [
        '$ php artisan reverb:start',
        '  INFO  Starting server on 0.0.0.0:8080',
        '',
        "broadcast(new MessageSent($message))->toOthers();",
        '',
        "Echo.private('chat').listen('MessageSent', render);",
      ],
    },
    featured: true,
  },

  // ---------- Laravel & PHP ----------
  {
    title: 'Circugo Streaming',
    description: 'Video-streaming platform with a content library, subscription plans and user accounts.',
    category: 'Laravel',
    tags: ['Laravel', 'MySQL', 'jQuery'],
    repo: gh('circugo'),
    live: pages('circugo'),
    image: circugo,
  },
  {
    title: 'Laravel E-commerce',
    description: 'Storefront with authentication, roles, product CRUD and a front end driven from the database.',
    category: 'Laravel',
    tags: ['Laravel', 'MySQL', 'Blade'],
    repo: gh('SEIP_LARAVEL-PROJECT'),
    image: laravelEcommerce,
  },
  {
    title: 'Parking Management',
    description: 'Find and book parking spaces, with availability tracking and admin tools for lot owners.',
    category: 'Laravel',
    tags: ['Laravel', 'MySQL', 'JavaScript'],
    repo: gh('Parking-Website'),
    code: {
      file: 'app/Models/Booking.php',
      lines: [
        'public function scopeOverlapping($q, $start, $end)',
        '{',
        "    return $q->where('starts_at', '<', $end)",
        "             ->where('ends_at', '>', $start);",
        '}',
      ],
    },
  },
  {
    title: 'Event Management System',
    description:
      'Create, search and register for events; admins track attendees, view statistics and export attendee lists to CSV.',
    category: 'PHP',
    tags: ['PHP 8.2', 'MySQL', 'jQuery', 'Bootstrap 5'],
    repo: gh('Event-Management-System'),
    code: {
      file: 'admin/export.php',
      lines: [
        "header('Content-Type: text/csv');",
        "$out = fopen('php://output', 'w');",
        "fputcsv($out, ['Name', 'Email', 'Registered']);",
        'foreach ($attendees as $row) {',
        '    fputcsv($out, $row);',
        '}',
      ],
    },
  },
  {
    title: 'PHP CMS & Blog',
    description: 'Raw PHP + MySQL blogging CMS with authentication, roles, comments, likes and search.',
    category: 'PHP',
    tags: ['PHP 8', 'MySQL', 'Auth'],
    repo: gh('CMS-PHP'),
    image: phpCms,
  },
  {
    title: 'PHP E-commerce',
    description: 'Online shop in raw PHP with authentication, roles, cart and order management.',
    category: 'PHP',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    repo: gh('ecommerce-PHP'),
    code: {
      file: 'cart.php',
      lines: [
        "$stmt = $db->prepare('SELECT price FROM products WHERE id = ?');",
        "$stmt->execute([$_POST['product_id']]);",
        "$_SESSION['cart'][$id] = ($_SESSION['cart'][$id] ?? 0) + 1;",
      ],
    },
  },
  {
    title: 'Student Management System',
    description: 'Student records, courses and results management built on CodeIgniter.',
    category: 'PHP',
    tags: ['CodeIgniter', 'MySQL', 'Bootstrap'],
    repo: gh('Student-management-system-PHP'),
    code: {
      file: 'controllers/Students.php',
      lines: [
        'public function index()',
        '{',
        "    $data['students'] = $this->student_model->all();",
        "    $this->load->view('students/index', $data);",
        '}',
      ],
    },
  },

  // ---------- Vue ----------
  {
    title: 'Vue Todo App',
    description: 'Category-based todo app built with the Vue 3 Composition API, deployed on Netlify.',
    category: 'Vue',
    tags: ['Vue 3', 'Composition API', 'Netlify'],
    repo: gh('Todo-App'),
    live: 'https://todo-app-vuejs3.netlify.app/',
    code: {
      file: 'App.vue',
      lines: [
        'const todos = ref([])',
        "const name = ref('')",
        '',
        'watch(todos, (v) => {',
        "  localStorage.setItem('todos', JSON.stringify(v))",
        '}, { deep: true })',
      ],
    },
  },
  {
    title: 'Vue E-commerce',
    description: 'Storefront with cart state and product filtering, built with Vue 3 and Vite.',
    category: 'Vue',
    tags: ['Vue 3', 'Vite', 'Composition API'],
    repo: gh('vue-basic-ecommerce'),
    code: {
      file: 'composables/useCart.js',
      lines: [
        'export function useCart() {',
        '  const items = ref([])',
        '  const total = computed(() =>',
        '    items.value.reduce((s, i) => s + i.price * i.qty, 0))',
        '  return { items, total }',
        '}',
      ],
    },
  },
  {
    title: 'Vue Blog',
    description: 'Blog-posting app with routing and reusable components, built with the Vue 3 Composition API.',
    category: 'Vue',
    tags: ['Vue 3', 'Vue Router', 'Vite'],
    repo: gh('Basic-Vue'),
    code: {
      file: 'views/PostDetails.vue',
      lines: [
        "const { post, error, load } = getPost(route.params.id)",
        'load()',
        '',
        '<template>',
        '  <article v-if="post">{{ post.title }}</article>',
        '</template>',
      ],
    },
  },

  // ---------- DevOps ----------
  {
    title: 'Nginx HTTPS Reverse Proxy',
    description:
      'Production-style Nginx on Ubuntu EC2: static hosting, self-signed SSL, HTTP→HTTPS redirect and reverse proxy to a Node.js backend.',
    category: 'DevOps',
    tags: ['Nginx', 'OpenSSL', 'Ubuntu', 'Node.js'],
    repo: gh('Nginx-Web-Server-with-HTTPS-SSL-Reverse-Proxy'),
    code: {
      file: '/etc/nginx/sites-available/secure-app',
      lines: [
        'server {',
        '    listen 443 ssl;',
        '    ssl_certificate /etc/ssl/certs/secure-app.crt;',
        '    location /api/ {',
        '        proxy_pass http://localhost:3000/;',
        '    }',
        '}',
      ],
    },
  },
  {
    title: 'Docker Networking on EC2',
    description: 'Docker on AWS EC2 with non-root access, plus hands-on bridge, host, none and custom bridge networks.',
    category: 'DevOps',
    tags: ['Docker', 'AWS EC2', 'Networking'],
    repo: gh('Docker-Installation-and-Networking-on-AWS-EC2'),
    code: {
      file: 'terminal',
      lines: [
        '$ docker network create --driver bridge app-net',
        '$ docker run -d --name api --network app-net api:latest',
        '$ docker run -d --name web --network app-net -p 80:80 web',
        '$ docker exec web ping -c1 api',
        '64 bytes from api.app-net: icmp_seq=1 ttl=64',
      ],
    },
  },

  // ---------- Front end ----------
  {
    title: 'Shopwise',
    description: 'Clean, fully responsive e-commerce storefront with product sliders and promo sections.',
    category: 'Frontend',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    repo: gh('Shopwise'),
    live: pages('Shopwise'),
    image: shopwise,
  },
  {
    title: 'MS Blog Template',
    description: 'Ten-plus page responsive blogging template built with Tailwind CSS.',
    category: 'Frontend',
    tags: ['Tailwind CSS', 'HTML', 'JavaScript'],
    repo: gh('Blog-Post-tamplate'),
    live: 'https://preview-msblog.netlify.app/',
    image: tailwindBlog,
  },
  {
    title: 'Essence Fashion Store',
    description: 'Fashion e-commerce template with collection banners, category tiles and product listings.',
    category: 'Frontend',
    tags: ['HTML', 'CSS', 'JavaScript'],
    repo: gh('essence-a-template'),
    live: pages('essence-a-template'),
    image: essence,
  },
  {
    title: 'Gymnasium',
    description: 'Fitness-club landing page with hero slider, plans, trainers and gallery sections.',
    category: 'Frontend',
    tags: ['HTML', 'CSS', 'JavaScript'],
    repo: gh('GYMNASIYM'),
    live: pages('GYMNASIYM'),
    image: gymnasium,
  },
  {
    title: 'Hard Rock Lyrics',
    description: 'Search songs by title or artist and fetch lyrics and album details from a public API.',
    category: 'Frontend',
    tags: ['JavaScript', 'REST API', 'CSS'],
    repo: gh('Hard-Rock'),
    live: pages('Hard-Rock'),
    image: hardRock,
  },
  {
    title: 'Simple Blog Template',
    description: 'Magazine-style blog layout with featured posts, story grid and newsletter sign-up.',
    category: 'Frontend',
    tags: ['Bootstrap 5', 'HTML', 'JavaScript'],
    repo: gh('simple-blog-post-template'),
    live: pages('simple-blog-post-template'),
    image: simpleBlog,
  },
  {
    title: 'Speed Typer',
    description: 'Typing-speed test that highlights mistakes, times each run and keeps a history of results.',
    category: 'Frontend',
    tags: ['JavaScript', 'HTML', 'CSS'],
    repo: gh('Typings-speed-checker'),
    live: pages('Typings-speed-checker'),
    image: speedTyper,
  },
];

export const projectCategories: ProjectCategory[] = ['Laravel', 'PHP', 'Vue', 'DevOps', 'Frontend'];
