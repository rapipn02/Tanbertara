import { fetchGallery } from '@/lib/api';

export const metadata = {
  title: "Galeri Desa | Tanjuang Baringin Utara",
  description: "Dokumentasi visual keindahan alam, adat istiadat, dan momentum kegiatan Nagari Tanjuang Baringin Utara.",
};

export default async function GaleriPage() {
  const mediaList = await fetchGallery();

  return (
    <div className="galeri-page">
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Multimedia</span>
          <h1>Galeri Desa</h1>
          <p>Dokumentasi visual keindahan alam, adat istiadat, dan momentum kegiatan Nagari Tanjuang Baringin Utara</p>
        </div>
      </header>

      <section className="section-padding" style={{ background: 'linear-gradient(to bottom, var(--bg-color) 0%, var(--bg-secondary) 100%)' }}>
        <div className="container">

          <div className="text-center" style={{ marginBottom: '48px' }}>
            <span className="section-tag">Album Dokumentasi</span>
            <h2 className="section-title">Dokumentasi Nagari</h2>
            <p className="section-desc">Kumpulan potret aktivitas warga dan kekayaan alam Nagari Tanjuang Baringin Utara</p>
          </div>

          <style>{`
            .pinterest-grid {
              column-count: 3;
              column-gap: 20px;
              padding: 20px 0;
            }
            @media (max-width: 992px) {
              .pinterest-grid { column-count: 2; }
            }
            @media (max-width: 576px) {
              .pinterest-grid { column-count: 1; }
            }
          `}</style>
          <div className="pinterest-grid">
            {mediaList.map((item) => (
              <div key={item.id} className="potensi-grid-item" style={{
                breakInside: 'avoid',
                marginBottom: '20px',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                <img
                  src={item.url}
                  alt={item.caption || ''}
                  style={{ width: '100%', display: 'block' }}
                />
                <div className="potensi-text-card">
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{item.caption}</h3>
                  <p style={{ fontSize: '13px', marginBottom: 0, opacity: 0.9 }}>{item.description}</p>
                </div>
              </div>
            ))}
            {mediaList.length === 0 && (
              <p style={{ color: 'var(--text-muted)' }}>Belum ada foto galeri.</p>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
