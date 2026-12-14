import { SITE_URL } from '@/lib/site';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Panel admin dan endpoint API tidak punya alasan berada di hasil
        // pencarian.
        //
        // /uploads SENGAJA tidak dilarang di sini. Berkas di sana dikirim
        // dengan header "X-Robots-Tag: noindex" — dan Google hanya bisa
        // membaca header itu kalau ia diizinkan mengambil berkasnya. Melarang
        // di robots.txt justru membuat noindex tak pernah terbaca, sehingga
        // URL-nya tetap bisa muncul di hasil pencarian.
        disallow: ['/admin', '/admin/', '/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
