'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AboutNagariTabs({ profile }) {
  const [activeTab, setActiveTab] = useState('visi_misi');

  const tabs = {
    visi_misi: {
      menuName: 'Visi & Misi',
      title: 'Visi & Misi Nagari',
      description: `Visi:\n"${profile?.visi_misi?.visi}"\n\nMisi Utama:\n${profile?.visi_misi?.misi?.map((m, idx) => `${idx + 1}. ${m}`).join('\n') || ''}`,
      image: null
    },
    perangkat: {
      menuName: 'Perangkat Nagari',
      title: 'Pemerintahan & Perangkat',
      description: `Pemerintahan Nagari Tanjuang Baringin Utara dipimpin oleh Wali Nagari ${profile?.perangkat_nagari?.[0]?.nama || 'Yogi Pratama, S.E'} didukung oleh Sekretaris Nagari, Kepala Seksi (Kasi), dan Kepala Urusan (Kaur) yang bekerja bersinergi melayani seluruh masyarakat jorong secara inklusif.`,
      image: profile?.perangkat_nagari?.find(p => p.id === 'wali-nagari')?.foto || '/images/bg_yogi.png',
      linkPath: '/profil#perangkat'
    },
    wilayah: {
      menuName: 'Batas & Geografis',
      title: 'Informasi Wilayah',
      description: 'Nagari Tanjuang Baringin Utara memiliki luas administratif sekitar 12.5 km² yang terbagi atas 2 Jorong utama. Berada di bawah Kecamatan Lubuk Sikaping, nagari ini berbatasan langsung dengan Nagari Sundata di sebelah timur dan Nagari Pauah di sebelah selatan.',
      bgImage: '/images/peta_tbu.png',
      linkPath: '/wilayah'
    }
  };

  const currentTab = tabs[activeTab];

  return (
    <div className="about-tabs-container" style={{ position: 'relative' }}>
      {/* Batik Background for About Section */}
      <img src="/images/bg-batik.png" alt="Batik Background" className="decor-item-batik-about" />

      {/* Centered Headers */}
      <div className="about-header text-center" style={{ position: 'relative', zIndex: 1 }}>
        <span className="section-tag">TENTANG NAGARI</span>
        <h2 className="section-title">Profil Nagari</h2>
        <p className="section-desc">
          {profile?.sejarah?.subJudul || 'Dari sebuah nagari, lahir perjalanan baru menuju Tanjuang Baringin Utara.'}
        </p>
      </div>

      {/* Tabs Layout */}
      <div className="tabs-grid" style={{ position: 'relative', zIndex: 1 }}>
        {/* Left Column: Menu list */}
        <div className="tabs-sidebar">
          <h3 className="sidebar-title">Informasi Umum</h3>
          <div className="sidebar-menu">
            {Object.keys(tabs).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`sidebar-link ${activeTab === key ? 'active' : ''}`}
              >
                <span>{tabs[key].menuName}</span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="sidebar-arrow"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Display Card */}
        <div className="tabs-content-card" style={{ position: 'relative' }}>
          {currentTab.bgImage && (
            <img src={currentTab.bgImage} alt="background map" style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              opacity: 0.15,
              zIndex: 0,
              pointerEvents: 'none'
            }} />
          )}
          <div className="card-content-left" style={{ zIndex: 1 }}>
            <h3 className="card-item-title">{currentTab.title}</h3>
            <p className="card-item-desc">
              {currentTab.description}
            </p>
            {currentTab.linkPath && (
              <Link href={currentTab.linkPath} className="card-item-link">
                Selengkapnya →
              </Link>
            )}
          </div>
          {currentTab.image && (
            <div className="card-content-right" style={currentTab.image.includes('batik') ? { backgroundColor: '#f9f9f9', zIndex: 1 } : { zIndex: 1 }}>
              <img src={currentTab.image} alt={currentTab.title} className="card-item-img" style={currentTab.image.includes('batik') ? { objectFit: 'contain', padding: '40px', opacity: 0.8 } : {}} />
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .about-tabs-container {
          width: 100%;
        }

        .about-header {
          margin-bottom: 56px;
        }

        .tabs-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 32px;
          align-items: flex-start;
        }

        /* Sidebar Styling */
        .tabs-sidebar {
          background: #ffffff;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .sidebar-title {
          font-size: 14px;
          font-weight: 700;
          color: var(--primary-color);
          padding-bottom: 16px;
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid rgba(212, 175, 55, 0.2);
        }

        .sidebar-menu {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .sidebar-link {
          background: transparent;
          border: none;
          text-align: left;
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 500;
          color: var(--text-muted);
          padding: 14px 16px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .sidebar-link:hover {
          color: var(--primary-color);
          background: #f7f5f0;
        }

        .sidebar-link.active {
          color: #ffffff;
          background: var(--primary-color);
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(13, 46, 34, 0.2);
        }

        .sidebar-arrow {
          opacity: 0;
          transform: translateX(-8px);
          transition: all 0.3s ease;
        }

        .sidebar-link.active .sidebar-arrow,
        .sidebar-link:hover .sidebar-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .sidebar-link.active .sidebar-arrow {
          color: #ffffff;
        }

        /* Main Content Card Styling */
        .tabs-content-card {
          display: flex;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(13, 46, 34, 0.06);
          overflow: hidden;
          min-height: 440px;
          transition: all 0.4s ease;
        }

        .card-content-left {
          flex: 1;
          padding: 48px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        .card-content-left::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: radial-gradient(circle at top right, rgba(212, 175, 55, 0.04), transparent 60%);
          pointer-events: none;
        }

        .card-item-title {
          font-size: 32px;
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 24px;
          line-height: 1.2;
          position: relative;
          z-index: 1;
        }

        .card-item-desc {
          font-size: 16px;
          color: var(--text-color);
          line-height: 1.8;
          margin-bottom: 32px;
          white-space: pre-line;
          opacity: 0.9;
          position: relative;
          z-index: 1;
        }

        .card-item-link {
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 15px;
          color: var(--primary-color);
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          padding-bottom: 4px;
          border-bottom: 2px solid var(--accent-color);
          position: relative;
          z-index: 1;
        }

        .card-item-link:hover {
          color: var(--accent-dark);
          border-bottom-color: var(--primary-color);
          transform: translateY(-2px);
        }

        .card-content-right {
          width: 45%;
          position: relative;
          overflow: hidden;
        }

        .card-item-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .tabs-content-card:hover .card-item-img {
          transform: scale(1.05);
        }

        @media (max-width: 992px) {
          .tabs-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .tabs-content-card {
            flex-direction: column-reverse;
            min-height: auto;
          }
          .card-content-right {
            width: 100%;
            height: 280px;
          }
          .card-content-left {
            padding: 32px;
          }
          .card-item-title {
            font-size: 26px;
          }
        }
      `}</style>
    </div>
  );
}
