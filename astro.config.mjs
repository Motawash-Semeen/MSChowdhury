// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo at https://motawash-semeen.github.io/MSChowdhury/
// If you move to a custom domain (or a <username>.github.io repo), set `base: '/'`
// and update `site` accordingly.
export default defineConfig({
  site: 'https://motawash-semeen.github.io',
  base: '/MSChowdhury',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // Responsive images get sensible defaults site-wide
    layout: 'constrained',
  },
});
