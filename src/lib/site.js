// NEXT_PUBLIC_BASE_URL menunjuk ke endpoint API ("https://tanbertara.id/api").
// robots.txt dan sitemap butuh origin situsnya, bukan endpoint API-nya.
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000/api')
  .replace(/\/api\/?$/, '')
  .replace(/\/$/, '');
