import Link from 'next/link';
import { fetchNews } from '@/lib/api';
import { formatTanggalIndonesia } from '@/lib/dateFormat';

export const metadata = {
  title: "Kabar Nagari | Tanjuang Baringin Utara",
  description: "Daftar berita, artikel, kegiatan pembangunan, dan pengumuman terbaru di Nagari Tanjuang Baringin Utara.",
};

export default async function NewsListPage() {
  let allNews = [];
  try {
    allNews = await fetchNews();
  } catch (err) {
    console.error("Failed to fetch news:", err);
  }

  return (
    <div className="news-archive-page">
      {/* Page Banner */}
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>BERITA TERBARU</span>
          <h1>Kabar Nagari</h1>
          <p>Ikuti informasi kegiatan, pembangunan, dan acara terbaru di nagari kami</p>
        </div>
      </header>

      {/* News Grid Section */}
      <section className="section-padding" style={{ background: 'linear-gradient(to bottom, var(--bg-color) 0%, var(--bg-secondary) 100%)' }}>
        <div className="container">
          {allNews.length === 0 ? (
            <div className="text-center" style={{ padding: '60px 0' }}>
              <p style={{ color: 'var(--text-muted)' }}>Tidak ada berita saat ini.</p>
            </div>
          ) : (
            <div className="news-grid-3">
              {allNews.map((item, idx) => (
                <Link key={idx} href={`/news/${item.id}`} className="news-card-flip-wrap">
                  <div className="news-card-flip-inner">
                    
                    {/* Front: Image with Title Overlay */}
                    <div className="news-card-flip-front">
                      <img src={item.gambar} alt={item.judul} />
                      <div className="news-card-flip-front-overlay">
                        <h3>{item.judul}</h3>
                      </div>
                    </div>
                    
                    {/* Back: Details */}
                    <div className="news-card-flip-back">
                      <div className="news-card-flip-back-content">
                        <span className="news-card-date">{formatTanggalIndonesia(item.tanggal)}</span>
                        <h3>{item.judul}</h3>
                        <p>{item.ringkasan.substring(0, 120)}...</p>
                        <span className="news-card-read">Baca Selengkapnya →</span>
                      </div>
                    </div>
                    
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
