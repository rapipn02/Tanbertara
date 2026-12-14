'use client';

export default function HistorySection({ profile }) {
  const sejarahTeks = profile?.sejarah?.paragraf1 || "Berawal dari semangat kebersamaan dan gotong royong, Nagari Tanjuang Baringin Utara terus berkembang menjadi pusat peradaban yang menjunjung tinggi nilai adat basandi syarak, syarak basandi Kitabullah.";
  const waliNagari = profile?.perangkat_nagari?.find(p => p.id === 'wali-nagari')?.nama || "Yogi Pratama, S.E";

  return (
    <section className="section-padding history-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Image */}
      <img 
        src="/images/bg-history.png" 
        alt="Background Sejarah" 
        style={{
          position: 'absolute',
          width: '100vw',
          maxWidth: 'none',
          height: '100%',
          objectFit: 'cover',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 0.08,
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <div className="container history-container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Left Column: Image Collage */}
        <div className="history-collage">
          {/* Wave Background SVG Removed */}

          <div className="img-wrapper img-top-left">
            <img src="/images/budaya2.jpg" alt="Sejarah Kiri Atas" />
          </div>
          
          <div className="img-wrapper img-bottom-right">
            <img src="/images/budaya1.jpg" alt="Sejarah Kanan Bawah" />
          </div>

          <div className="floating-badge">
            <h3 className="badge-title">8<br/>Tahun<br/>Berdiri</h3>
          </div>
        </div>

        {/* Right Column: Text Content */}
        <div className="history-content">
          <h2 className="history-title">Sejarah Nagari Tanjuang Baringin Utara</h2>
          <p className="history-desc">{sejarahTeks}</p>
        </div>

      </div>
    </section>
  );
}
