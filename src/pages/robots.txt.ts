// Сторінки до запуску закриває noindex у Base.astro: Google має їх відкрити, щоб його побачити.
export const GET = () =>
  new Response('User-agent: *\nAllow: /\n\nSitemap: https://paragliding.com.ua/sitemap-index.xml\n');
