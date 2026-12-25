import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Службові сторінки не потрапляють у sitemap. Головна теж, поки не погоджено її тексти:
// після погодження прибери '/' звідси та noindex у src/pages/index.astro
const isHidden = (page) => {
  const { pathname } = new URL(page);
  return pathname === '/' || pathname.startsWith('/shablony/') || pathname.startsWith('/styleguide/');
};

export default defineConfig({
  site: 'https://paragliding.com.ua',
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (page) => !isHidden(page) }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
