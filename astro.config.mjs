// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://softify.dev',

  image: {
    domains: ['images.unsplash.com', 'plus.unsplash.com', 'randomuser.me'],
    remotePatterns: [{ protocol: 'https', hostname: '**.unsplash.com' }]
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});