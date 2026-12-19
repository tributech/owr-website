// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.oldworldrankings.com',
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes('/sponsor-deck') &&
        !page.includes('/sponsor-contract') &&
        !page.includes('/brand/') &&
        !page.includes('/become-a-tester') &&
        !page.includes('/live-round-draw/b/') &&
        !page.includes('/live-round-draw/c/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['www.owr-local.site'],
    },
    preview: {
      allowedHosts: ['www.owr-local.site'],
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5091,
  },
});
