import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://paragliding.com.ua',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Службова сторінка не потрапляє в sitemap
      filter: (page) => !page.endsWith('/styleguide/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
