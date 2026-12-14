import Link from 'next/link';
import { fetchNewsById, fetchNews } from '@/lib/api';
import { formatTanggalIndonesia } from '@/lib/dateFormat';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  try {
    const article = await fetchNewsById(id);
    return {
      title: `${article.judul} | Kabar Nagari`,
      description: article.ringkasan,
    };
  } catch (err) {
    return {
      title: "Detail Berita | Kabar Nagari",
    };
  }
}

export default async function NewsDetailPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  
  let article;
  let allNews = [];

  try {
    article = await fetchNewsById(id);
    allNews = await fetchNews();
  } catch (err) {
    return (
      <div className="container error-container text-center" style={{ padding: '120px 24px' }}>
        <h2>Berita Tidak Ditemukan</h2>
        <p style={{ color: 'var(--text-muted)', margin: '16px 0 32px 0' }}>Maaf, artikel berita yang Anda cari tidak tersedia atau telah dihapus.</p>
        <Link href="/" className="btn btn-primary">Kembali ke Beranda</Link>
      </div>
    );
  }

  // Filter other news to show in the sidebar
  const otherNews = allNews.filter(item => item.id !== id).slice(0, 3);

  return (
    <div className="news-detail-page">
      {/* Banner Space offset for Fixed Navbar */}
      <div className="navbar-spacer"></div>

      <div className="container article-layout section-padding">
        {/* Main Article (Left Column) */}
        <article className="main-article">
          <Link href="/" className="back-link">
            ← Kembali ke Beranda
          </Link>
          
          <div className="article-header">
            <span className="article-tag">Kabar Nagari</span>
            <h1 className="article-title">{article.judul}</h1>
            <div className="article-meta">
              <span className="meta-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-color)' }}>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{formatTanggalIndonesia(article.tanggal)}</span>
              </span>
              <span className="meta-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-color)' }}>
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                <span>Penulis: {article.penulis}</span>
              </span>
            </div>
          </div>

          <div className="article-image">
            <img src={article.gambar} alt={article.judul} />
          </div>

          <div className="article-content">
            {article.konten.map((para, idx) => (
              <p key={idx} className="article-paragraph">
                {para}
              </p>
            ))}
          </div>
        </article>

        {/* Sidebar (Right Column) */}
        <aside className="article-sidebar">
          <div className="sidebar-card glass-panel">
            <h3>Berita Lainnya</h3>
            <div className="sidebar-list">
              {otherNews.map((item, idx) => (
                <Link key={idx} href={`/news/${item.id}`} className="sidebar-item">
                  <img src={item.gambar} alt={item.judul} />
                  <div className="sidebar-item-info">
                    <span className="sidebar-item-date">{formatTanggalIndonesia(item.tanggal)}</span>
                    <h4>{item.judul}</h4>
                  </div>
                </Link>
              ))}
              
              {otherNews.length === 0 && (
                <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Tidak ada berita lain saat ini.</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
