import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://paragliding.com.ua',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
