// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Your site's production URL — used for canonical links + the sitemap.
  //
  // • Custom/apex domain (recommended): set it here (e.g. 'https://lab.example.edu')
  //   and put that same host in public/CNAME. Do NOT set `base`.
  // • No custom domain (project page at <user>.github.io/<repo>): instead use
  //   site: 'https://<user>.github.io' and base: '/<repo>', and delete public/CNAME.
  site: 'https://acbrittenjones.github.io',
  // The site is served from https://acbrittenjones.github.io/oculargenomics/,
  // so every page lives under this sub-folder.
  base: '/oculargenomics',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});