import Link from 'next/link';
import { fetchProfile, fetchNews, fetchPotentials, fetchUMKM, fetchAgenda } from '@/lib/api';
import { formatTanggalIndonesia } from '@/lib/dateFormat';
import AboutNagariTabs from '@/components/AboutNagariTabs';
import AgendaCarousel from '@/components/AgendaCarousel';
import UmkmCarousel from '@/components/UmkmCarousel';
import HistorySection from '@/components/HistorySection';
import AnimatedSection from '@/components/AnimatedSection';

export default async function Home() {
  const profile = await fetchProfile();
  const news = await fetchNews();
  const potentials = await fetchPotentials();
  const umkmList = await fetchUMKM();
  const agenda = await fetchAgenda();

  const waliNagari = profile.perangkat_nagari?.find(p => p.id === 'wali-nagari') || {};
  const latestNews = news.slice(0, 3);
  const displayUMKM = umkmList.slice(0, 6);

  return (
    <div className="home-page">

      {/* ══════════════════════════════════════
          1. HERO — Centered landscape + title + search
          ══════════════════════════════════════ */}
      <header className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-content-left">
            <AnimatedSection delay={0.1} direction="right">
              <span className="hero-tagline">SELAMAT DATANG DI NAGARI TANJUANG BARINGIN UTARA</span>
            </AnimatedSection>
            <AnimatedSection delay={0.3} direction="right">
              <h1 className="hero-title-left">
                Keindahan Alam, Budaya yang Lestari,<br />Masa Depan yang Berkembang.
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.5} direction="right">
              <p className="hero-desc-left">
                Jelajahi potensi wisata, pertanian, UMKM, budaya, dan kehidupan masyarakat Nagari Tanjuang Baringin Utara
              </p>
            </AnimatedSection>
          </div>
        </div>
      </header>



      {/* ══════════════════════════════════════
          2. SEJARAH NAGARI (New Layout)
          ══════════════════════════════════════ */}
      <AnimatedSection delay={0.2}>
        <HistorySection profile={profile} />
      </AnimatedSection>

      {/* ══════════════════════════════════════
          3. TENTANG & PETA NAGARI
          ══════════════════════════════════════ */}
      <section className="section-padding about-nagari-section" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Background Minangkabau Decorations */}
        <div className="minang-decorations">
          <img src="/images/rumah_gadang.png" alt="Rumah Gadang Kiri" className="decor-item decor-item-rg-left" />
          <img src="/images/rumah_gadang.png" alt="Rumah Gadang Kanan" className="decor-item decor-item-rg-right" />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Explore Banner Card (Peta) */}
          <AnimatedSection delay={0.2}>
            <div className="explore-banner-card" style={{ marginBottom: '64px' }}>
              <div className="explore-banner-map">
                <img
                  src="/images/petaa.png?v=1"
                  alt="Peta Nagari Tanjuang Baringin Utara"
                  className="vector-map-svg-small"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '280px',
                    objectFit: 'contain'
                  }}
                />
              </div>

              <div className="explore-banner-divider"></div>

              <div className="explore-banner-text">
                <span className="eb-tag">PETA WILAYAH</span>
                <h2 className="eb-title">Lihat Peta Nagari</h2>
                <p className="eb-desc">
                  Lihat letak jorong, fasilitas umum, dan lokasi penting lainnya melalui peta.
                </p>
              </div>

              <div className="explore-banner-action">
                <a
                  href="https://maps.app.goo.gl/p2dJJqbjRn2XMfXG8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Buka Peta
                </a>
              </div>
            </div>

            {/* Tentang Nagari Tabs */}
            <AboutNagariTabs profile={profile} />
          </AnimatedSection>
        </div>
      </section>

      {/* ══════════════════════════════════════
          5. AGENDA — Carousel-style event cards with arrows
          ══════════════════════════════════════ */}
      <section className="section-padding agenda-home-section" style={{ overflow: 'hidden' }}>
        <div className="container">
          <AnimatedSection delay={0.2}>
            <div className="agenda-header-row">
              <div>
                <h2 className="section-title">Kegiatan Mendatang</h2>
                <span className="section-tag" style={{ marginBottom: 0 }}>KEGIATAN, AGENDA & ACARA PENTING</span>
              </div>
              <Link href="/agenda" className="btn btn-outline">Lihat Semua Kegiatan</Link>
            </div>

            <AgendaCarousel agenda={agenda.slice(0, 4)} />
          </AnimatedSection>
        </div>
      </section>

      {/* ══════════════════════════════════════
          6. KABAR NAGARI — 3-column news cards
          ══════════════════════════════════════ */}
      <section id="berita" className="section-padding news-section-v2" style={{ position: 'relative', overflow: 'hidden' }}>
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <AnimatedSection delay={0.2}>
            <div className="text-center">
              <span className="section-tag">BERITA TERBARU</span>
              <h2 className="section-title">Kabar Nagari</h2>
              <p className="section-desc">Ikuti informasi kegiatan, pembangunan, dan acara terbaru di nagari kami</p>
            </div>
            <div className="news-grid-3">
              {latestNews.map((item, idx) => (
                <AnimatedSection key={idx} delay={0.2 + (idx * 0.15)} direction="up">
                  <Link href={`/news/${item.id}`} className="news-card-flip-wrap">
                    <div className="news-card-flip-inner">

                      {/* Front: Image only with Title Overlay */}
                      <div className="news-card-flip-front">
                        <img src={item.gambar} alt={item.judul} />
                        <div className="news-card-flip-front-overlay">
                          <h3>{item.judul}</h3>
                        </div>
                      </div>

                      {/* Back: Explanation */}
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
                </AnimatedSection>
              ))}
            </div>

            <div className="text-center" style={{ marginTop: '48px' }}>
              <Link href="/news" className="btn btn-outline">Lihat Lainnya</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>




      {/* ══════════════════════════════════════
          8b. POTENSI NAGARI — Collage grid
          ══════════════════════════════════════ */}
      <section id="potensi" className="potensi-collage-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '48px' }}>
            <AnimatedSection delay={0.1} direction="up">
              <span className="section-tag" style={{ color: 'var(--accent-color)' }}>KEKAYAAN DESA</span>
            </AnimatedSection>
            <AnimatedSection delay={0.3} direction="up">
              <h2 className="section-title" style={{ color: '#ffffff' }}>Potensi Nagari</h2>
            </AnimatedSection>
            <AnimatedSection delay={0.5} direction="up">
              <p className="section-desc" style={{ color: 'rgba(255,255,255,0.7)' }}>Eksplorasi keindahan alam, budaya, dan kuliner khas nagari kami</p>
            </AnimatedSection>
          </div>

          <div className="potensi-grid">
            {potentials.slice(0, 6).map((item, idx) => (
              <AnimatedSection key={item.id} delay={0.2 + (idx * 0.15)} direction="up" scale={0.9} className={`potensi-grid-item ${['item-left-top','item-left-bottom','item-mid-top','item-mid-bottom','item-right-top','item-right-bottom'][idx]}`}>
                <img src={item.gambar} alt={item.judul} />
                <div className="potensi-text-card">
                  <h3>{item.judul}</h3>
                  <p>{item.deskripsi}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          8. UMKM — Premium product showcase
          ══════════════════════════════════════ */}
      <section className="section-padding umkm-home-section">
        <div className="container">
          <div className="text-center">
            <AnimatedSection delay={0.1} direction="up">
              <span className="section-tag">EKONOMI KREATIF</span>
            </AnimatedSection>
            <AnimatedSection delay={0.3} direction="up">
              <h2 className="section-title">Produk UMKM Unggulan</h2>
            </AnimatedSection>
            <AnimatedSection delay={0.5} direction="up">
              <p className="section-desc">Mendukung karya dan cita rasa lokal dari perajin dan pengusaha kuliner nagari</p>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={0.7} direction="up">
            <UmkmCarousel displayUMKM={displayUMKM} />
            <div className="text-center" style={{ marginTop: '40px' }}>
              <Link href="/potensi?tab=umkm" className="btn btn-primary">Lihat Semua Produk UMKM</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
