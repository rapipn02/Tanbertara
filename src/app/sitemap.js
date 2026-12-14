import { prisma } from '@/lib/prisma';
import { SITE_URL } from '@/lib/site';

// Daftar halaman yang memang milik situs ini. Selain berguna untuk mesin
// pencari, sitemap yang eksplisit membuat halaman asing gampang ketahuan:
// apa pun yang muncul di Google Search Console tapi tidak ada di sini patut
// dicurigai.
const STATIC_PATHS = [
  '', '/profil', '/data-wilayah', '/potensi', '/news',
  '/agenda', '/galeri', '/dokumen', '/transparansi-dana', '/kontak',
];

export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();

  const pages = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.7,
  }));

  // Berita punya alamat sendiri per artikel. Kalau database sedang tidak bisa
  // dihubungi, sitemap tetap terbit berisi halaman statis saja.
  try {
    const news = await prisma.news.findMany({ select: { id: true, tanggal: true } });
    for (const item of news) {
      pages.push({
        url: `${SITE_URL}/news/${item.id}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.5,
      });
    }
  } catch (error) {
    console.error('Sitemap: gagal membaca berita:', error);
  }

  return pages;
}
