'use client';

import Link from 'next/link';

export default function UmkmCarousel({ displayUMKM }) {
  // We duplicate the array so the continuous marquee animation is seamless
  const duplicatedItems = [...displayUMKM, ...displayUMKM];

  return (
    <div className="umkm-grid-premium">
      <div className="umkm-marquee-track">
        {duplicatedItems.map((item, idx) => (
          <Link key={idx} href="/potensi?tab=umkm" className="umkm-premium-card">
            {/* Full-bleed image */}
            <div className="umkm-premium-img">
              <img src={item.gambar} alt={item.nama} />
              <div className="umkm-premium-gradient"></div>
              {item.unggulan && <span className="umkm-premium-badge-star">★ Unggulan</span>}
              {item.qris && <span className="umkm-premium-badge-qris">QRIS</span>}
            </div>

            {/* Info overlay at bottom */}
            <div className="umkm-premium-info">
              <span className="umkm-premium-cat">{item.kategori}</span>
              <h4>{item.nama}</h4>
              <p className="umkm-premium-desc">{item.deskripsi.substring(0, 90)}...</p>
              <div className="umkm-premium-bottom">
                <span className="umkm-premium-price">{item.harga}</span>
                <span className="umkm-premium-cta">Lihat Detail &rarr;</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
