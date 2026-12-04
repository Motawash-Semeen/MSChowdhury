# MS Chowdhury — Portfolio

Personal portfolio of **Motawash Semeen Chowdhury**, Software Engineer at Business Automation Ltd.

**Live:** https://motawash-semeen.github.io/MSChowdhury/

Built with [Astro](https://astro.build): static HTML, very little JavaScript, optimised images, dark and light themes, and SEO metadata. It deploys to GitHub Pages automatically on every push to `main`.

## Editing content

All content lives in `src/data/`, so you never need to touch the components to update the site:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, headline, intro, email, social links, hero stats, contact-form endpoint |
| `src/data/projects.ts` | **Government/client work** (BIDA, BHTPA, a2i, BCSIS, SDG, …) and **side projects** |
| `src/data/resume.ts` | Experience, education, training, skills, certificates, testimonials |

### Add a government / client project

Copy one object in `clientProjects` (in `src/data/projects.ts`) and edit it:

```ts
{
  code: 'BEZA',                       // big label on the card
  name: 'One Stop Service',
  client: 'Bangladesh Economic Zones Authority',
  summary: 'One or two sentences…',
  highlights: ['Point one', 'Point two'],
  role: 'What you did',
  stack: ['Laravel', 'MySQL'],
  url: 'https://example.gov.bd',      // optional
  hue: 30,                            // 0–360, colour of the card artwork
  year: '2025 — Present',
},
```

### Add a side project

Add an object to `projects` in `src/data/projects.ts`. Every card shows an image:

- **Screenshot:** save a 1280×800 image in `src/assets/projects/`, import it at the top of the file and set `image: myImport`.
- **No UI (package, server, CLI):** set `code: { file: 'terminal', lines: ['$ composer require …'] }` and the card shows a code window instead.

The first 9 projects show by default; the rest appear under **Show all**.

### Replace the resume (CV)

Overwrite `public/resume.pdf` with your latest CV, keeping the same file name.

### Contact form (free email delivery)

The form sends messages through [FormSubmit](https://formsubmit.co), which is free and needs no account or API key. The address it delivers to is set in `formEndpoint` in `src/data/site.ts`.

**One-time activation:** the first message sent from the live site triggers an "Activate Form" email from FormSubmit to that inbox. Click the button in it once; from then on every message is delivered. Check your spam folder if it does not arrive.

- **Hide your address (optional):** after activating, FormSubmit emails you a random alias. Replace the email in `formEndpoint` with that alias so the address is not visible in the page source.
- **Spam protection:** a hidden honeypot field silently drops bot submissions.
- **Fallback:** if sending fails, the visitor's email app opens with the message filled in. Set `formEndpoint` to '' to always use that instead.

## Local development

Requires Node.js 20.3 or newer.

```bash
npm install
npm run dev       # http://localhost:4321/MSChowdhury/
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

One-time setup: in the GitHub repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

To use a custom domain later, set `site` to your domain and `base` to `'/'` in `astro.config.mjs`, then add the domain under Settings → Pages.

## Project structure

```
src/
  assets/       images (optimised to WebP at build time)
  components/   one component per page section
  data/         ← all editable content
  layouts/      HTML shell, SEO tags, theme script
  pages/        index and 404
  styles/       design tokens and shared styles
public/         files served as-is (favicon, resume, robots.txt)
```
