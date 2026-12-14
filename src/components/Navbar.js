'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    {
      name: 'Profil Desa',
      submenu: [
        { name: 'Profil Nagari', path: '/profil' },
        { name: 'Pemerintahan', path: '/profil#perangkat' }
      ]
    },
    { name: 'Data & Wilayah', path: '/data-wilayah' },
    { name: 'Produk UMKM', path: '/potensi' },
    {
      name: 'Informasi Publik',
      submenu: [
        { name: 'Berita Terbaru', path: '/#berita' },
        { name: 'Agenda Kegiatan', path: '/agenda' },
        { name: 'Galeri Foto & Video', path: '/galeri' },
        { name: 'Transparansi Dana', path: '/transparansi-dana' }
      ]
    },
    { name: 'Dokumen', path: '/dokumen' },
    { name: 'Kontak', path: '/kontak' }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link href="/" className="logo-section">
          <div className="logo-text">
            <span className="logo-title">Tanjuang Baringin Utara</span>
            <span className="logo-subtitle">Kab. Pasaman</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links">
          {navLinks.map((link, index) => {
            if (link.submenu) {
              const isSubmenuActive = link.submenu.some(sub => pathname === sub.path || pathname.startsWith(sub.path + '/'));
              return (
                <div key={index} className="nav-item-dropdown">
                  <button className={`nav-link dropdown-toggle ${isSubmenuActive ? 'active' : ''}`}>
                    {link.name}
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="chevron-icon">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className="dropdown-menu glass-panel">
                    {link.submenu.map((sub, subIdx) => {
                      const isItemActive = pathname === sub.path;
                      return (
                        <Link key={subIdx} href={sub.path} className={`dropdown-item ${isItemActive ? 'active' : ''}`}>
                          {sub.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            }
            const isActive = pathname === link.path;
            return (
              <Link
                key={index}
                href={link.path}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <span className={`bar ${mobileMenuOpen ? 'change' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'change' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'change' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`mobile-nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-container">
          {navLinks.map((link, index) => {
            if (link.submenu) {
              const isOpen = mobileDropdownOpen === index;
              const isSubmenuActive = link.submenu.some(sub => pathname === sub.path || pathname.startsWith(sub.path + '/'));
              return (
                <div key={index} className="mobile-dropdown-item">
                  <button 
                    className={`mobile-nav-link dropdown-toggle-mobile ${isOpen ? 'active-dropdown' : ''} ${isSubmenuActive ? 'active' : ''}`}
                    onClick={() => setMobileDropdownOpen(isOpen ? null : index)}
                  >
                    {link.name}
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`chevron-icon-mobile ${isOpen ? 'rotate' : ''}`}>
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className={`mobile-submenu ${isOpen ? 'show' : ''}`}>
                    {link.submenu.map((sub, subIdx) => {
                      const isItemActive = pathname === sub.path;
                      return (
                      <Link 
                        key={subIdx} 
                        href={sub.path} 
                        className={`mobile-sub-link ${isItemActive ? 'active' : ''}`}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDropdownOpen(null);
                        }}
                      >
                        {sub.name}
                      </Link>
                      );
                    })}
                  </div>
                </div>
              );
            }
            const isActive = pathname === link.path;
            return (
              <Link
                key={index}
                href={link.path}
                className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 24px 0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          color: #ffffff;
        }

        .navbar.scrolled {
          padding: 16px 0;
          background: rgba(13, 46, 34, 0.95);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.15);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 18px;
          letter-spacing: 0.5px;
          line-height: 1.2;
        }

        .logo-subtitle {
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--accent-color);
          font-weight: 600;
        }

        .nav-links {
          display: flex;
          gap: 28px;
          align-items: center;
        }

        /* Dropdown Trigger Item */
        .nav-item-dropdown {
          position: relative;
          display: inline-block;
        }

        :global(.nav-link) {
          font-family: var(--font-display) !important;
          font-weight: 500 !important;
          font-size: 15px !important;
          letter-spacing: 0.5px !important;
          position: relative;
          opacity: 0.85;
          padding: 8px 0 !important;
          margin: 0;
          color: #ffffff !important;
          display: inline-flex !important;
          align-items: center !important;
          gap: 6px !important;
          background: transparent !important;
          border: none !important;
          cursor: pointer;
          transition: var(--transition);
          line-height: 1.5 !important;
          text-align: left;
          outline: none;
          -webkit-appearance: none;
          appearance: none;
          text-decoration: none !important;
        }

        :global(.nav-link:hover),
        :global(.nav-link.active) {
          opacity: 1 !important;
          color: var(--accent-color) !important;
        }

        .dropdown-toggle {
          padding-right: 4px;
        }

        .chevron-icon {
          transition: transform 0.2s ease;
        }

        .nav-item-dropdown:hover .chevron-icon {
          transform: rotate(180deg);
        }

        /* Dropdown Menu styling */
        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(8px);
          background: rgba(13, 46, 34, 0.98);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-sm);
          padding: 8px 0;
          min-width: 190px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
          opacity: 0;
          visibility: hidden;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          pointer-events: none;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        /* Top triangle pointing to active link (centered) */
        .dropdown-menu::before {
          content: '';
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          border-width: 6px;
          border-style: solid;
          border-color: transparent transparent rgba(13, 46, 34, 0.98) transparent;
          transition: all 0.25s ease;
        }

        .nav-item-dropdown:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
          pointer-events: auto;
        }

        :global(.dropdown-item) {
          color: rgba(255, 255, 255, 0.85) !important;
          padding: 12px 24px !important;
          font-family: var(--font-sans) !important;
          font-size: 14.5px;
          font-weight: 500;
          transition: all 0.25s ease;
          text-align: center !important;
          display: block !important;
          white-space: nowrap;
          text-decoration: none;
        }

        :global(.dropdown-item:hover),
        :global(.dropdown-item.active) {
          color: #ffffff !important;
          background: rgba(212, 175, 55, 0.15) !important; /* Accent highlight */
        }

        /* Mobile Styles */
        .mobile-menu-btn {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          width: 24px;
          height: 18px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
          z-index: 1001;
        }

        .bar {
          width: 100%;
          height: 2px;
          background-color: #ffffff;
          transition: all 0.3s ease;
        }

        .bar.change:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
        }

        .bar.change:nth-child(2) {
          opacity: 0;
        }

        .bar.change:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
        }

        .mobile-nav-menu {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: var(--primary-color);
          flex-direction: column;
          justify-content: center;
          align-items: center;
          opacity: 0;
          pointer-events: none;
          transition: all 0.3s ease;
          z-index: 999;
        }

        .mobile-nav-menu.open {
          opacity: 0.98;
          pointer-events: auto;
          display: flex;
        }

        .mobile-nav-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 100%;
          max-width: 320px;
          text-align: center;
          max-height: 80vh;
          overflow-y: auto;
          padding: 20px 0;
        }

        :global(.mobile-nav-link) {
          font-family: var(--font-display) !important;
          font-size: 22px !important;
          font-weight: 600 !important;
          color: #ffffff !important;
          display: inline-flex !important;
          align-items: center !important;
          gap: 8px !important;
          justify-content: center !important;
          background: transparent !important;
          border: none !important;
          cursor: pointer;
          width: 100% !important;
          padding: 6px 0 !important;
          text-decoration: none !important;
        }

        :global(.mobile-nav-link.active),
        :global(.mobile-nav-link.active-dropdown) {
          color: var(--accent-color) !important;
        }

        .chevron-icon-mobile {
          transition: transform 0.2s ease;
        }

        .chevron-icon-mobile.rotate {
          transform: rotate(180deg);
        }

        .mobile-dropdown-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .mobile-submenu {
          display: none;
          flex-direction: column;
          gap: 12px;
          margin-top: 10px;
          padding: 8px 24px;
          border-left: 2px solid rgba(255, 255, 255, 0.15);
          width: 100%;
        }

        .mobile-submenu.show {
          display: flex;
        }

        :global(.mobile-sub-link) {
          color: rgba(255, 255, 255, 0.75) !important;
          font-family: var(--font-sans) !important;
          font-size: 16px !important;
          font-weight: 500 !important;
          transition: var(--transition);
          padding: 4px 0 !important;
          text-decoration: none !important;
        }

        :global(.mobile-sub-link:hover),
        :global(.mobile-sub-link.active) {
          color: var(--accent-color) !important;
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .mobile-nav-menu {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}
