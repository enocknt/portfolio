// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://enock.com.br',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap({
      serialize(item) {
        const { pathname } = new URL(item.url);
        item.lastmod = new Date().toISOString();
        if (pathname === '/' || pathname === '/en/') {
          item.changefreq = 'monthly';
          item.priority = 1.0;
        } else if (pathname.includes('/blog')) {
          item.changefreq = 'weekly';
          item.priority = 0.7;
        } else {
          item.changefreq = 'monthly';
          item.priority = 0.8;
        }
        return item;
      }
    })
  ]
});