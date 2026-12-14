import { fetchProfile } from '@/lib/api';

export const metadata = {
  title: "Profil Nagari | Tanjuang Baringin Utara",
  description: "Sejarah, Visi, Misi, dan Struktur Organisasi Perangkat Pemerintahan Nagari Tanjuang Baringin Utara.",
};

export default async function ProfilPage() {
  const profile = await fetchProfile();
  const perangkat = profile.perangkat_nagari || [];

  const waliNagari = perangkat.find(p => p.level === 1) || {};

  return (
    <div className="profil-page">
      {/* Page Banner */}
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Tentang Kami</span>
          <h1>Profil Nagari</h1>
          <p>Mengenal lebih dekat sejarah, visi misi, dan kepengurusan pemerintahan Nagari Tanjuang Baringin Utara</p>
        </div>
      </header>

      {/* Batik Background Wrapper — covers profile + struktur title */}
      <div className="batik-bg-wrapper" style={{ background: 'linear-gradient(to bottom, var(--bg-color) 0%, var(--bg-secondary) 40%, var(--bg-color) 100%)' }}>

      {/* 1. MAIN PROFILE DETAILS (WELCOME MESSAGE & VISI/MISI & SEJARAH) */}
      <section className="profile-main-section" style={{ position: 'relative' }}>
        {/* Background Batik Decorations Removed */}
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          
          <div className="profile-top-layout">
            {/* Row 1: Welcome Message Card (Full Width) */}
            <div className="welcome-card glass-panel">
              <div className="welcome-card-content">
                <div className="welcome-image-wrapper">
                  <img src={waliNagari.foto || '/images/bg_yogi.png'} alt={waliNagari.nama} />
                </div>
                <div className="welcome-text-wrapper">
                  <span className="welcome-badge">
                    Sambutan Wali Nagari
                  </span>
                  <blockquote className="welcome-quote">
                    "{waliNagari.sambutan || 'Selamat datang di portal resmi Nagari Tanjuang Baringin Utara.'}"
                  </blockquote>
                  <div className="welcome-author">
                    <h4>Bapak {waliNagari.nama}</h4>
                    <p>{waliNagari.jabatan}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Visi & Misi Stack (Side-by-Side) */}
            <div className="visimisi-row">
              {/* Vision Card */}
              <div className="visi-card-small glass-panel">
                <div className="card-title-row">
                  <h3>Visi Nagari</h3>
                </div>
                <p style={{ marginTop: '12px' }}>"{profile.visi_misi.visi}"</p>
              </div>

              {/* Mission Card */}
              <div className="misi-card-small glass-panel">
                <div className="card-title-row">
                  <h3>Misi Nagari</h3>
                </div>
                <ol className="mission-list-official" style={{ marginTop: '12px' }}>
                  {profile.visi_misi.misi.map((misi, index) => (
                    <li key={index}>
                      <span className="mission-number">{index + 1}.</span>
                      <span className="mission-text">{misi}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Bottom: Village History Card */}
          <div className="history-full-card glass-panel" style={{ marginTop: '32px' }}>
            <div className="card-title-row">
              <h2>Sejarah Singkat Nagari</h2>
            </div>
            
            <div className="history-card-body" style={{ marginTop: '16px' }}>
              <p className="history-lead">{profile.sejarah.subJudul}</p>
              <p>{profile.sejarah.paragraf1}</p>
              <p>{profile.sejarah.paragraf2}</p>
              <p>
                Sebagai nagari pemekaran sejak tahun 2017, Nagari Tanjuang Baringin Utara bertekad mandiri dalam tata kelola administrasi dan peningkatan kesejahteraan. Dengan partisipasi aktif masyarakat dan didukung potensi alam yang memadai, nagari terus menggalakkan pembangunan berkelanjutan di setiap aspek kehidupan.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. STRUKTUR ORGANISASI */}
      <section id="perangkat" className="section-padding struktur-section">
        <div className="container">
          <div className="text-center">
            <span className="section-tag">Struktur Pemerintahan</span>
            <h2 className="section-title">Perangkat Nagari</h2>
            <p className="section-desc">Pimpinan dan staf pelaksana pemerintahan Nagari Tanjuang Baringin Utara</p>
          </div>

          {/* Bagan resmi — versi gambar, dapat dibuka ukuran penuh */}
          <figure className="bagan-struktur">
            <a
              href="/images/struktur-organisasi.png"
              target="_blank"
              rel="noopener noreferrer"
              className="bagan-struktur-frame"
              aria-label="Buka bagan struktur organisasi ukuran penuh"
            >
              <picture>
                <source srcSet="/images/struktur-organisasi.webp" type="image/webp" />
                <img
                  src="/images/struktur-organisasi.png"
                  alt="Bagan struktur organisasi Pemerintah Nagari Tanjuang Baringin Utara"
                  width={2400}
                  height={1761}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </a>
          </figure>

        </div>
      </section>
      </div>{/* End batik-bg-wrapper */}
    </div>
  );
}
