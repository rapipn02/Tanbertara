import Link from 'next/link';
import AnimatedSection from './AnimatedSection';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <AnimatedSection className="footer-brand" delay={0.1} direction="up">
          <div className="footer-logo">
            <div>
              <h3>Tanjuang Baringin Utara</h3>
              <span className="logo-subtitle">Kabupaten Pasaman</span>
            </div>
          </div>
          <p className="footer-desc">
            Nagari mandiri yang menjunjung tinggi adat, budaya Minangkabau, 
            serta mengembangkan potensi ekonomi kreatif demi kesejahteraan bersama.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="#" className="social-icon-btn" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="social-icon-btn" aria-label="YouTube">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection className="footer-links" delay={0.3} direction="up">
          <h4>Tautan Pintas</h4>
          <ul>
            <li><Link href="/">Beranda</Link></li>
            <li><Link href="/profil">Profil Nagari</Link></li>
            <li><Link href="/potensi">Potensi & UMKM</Link></li>
            <li><Link href="/agenda">Agenda Kegiatan</Link></li>
            <li><Link href="/news">Kabar Nagari</Link></li>
          </ul>
        </AnimatedSection>

        <AnimatedSection className="footer-contact" delay={0.5} direction="up">
          <h4>Hubungi Kami</h4>
          <div className="contact-item">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="contact-text">
              <strong>Alamat</strong>
              <span>Kantor Wali Nagari Tanjuang Baringin Utara, Kec. Lubuk Sikaping, Kab. Pasaman</span>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className="contact-text">
              <strong>Telepon</strong>
              <span>+62 812-3456-7890</span>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div className="contact-text">
              <strong>Email</strong>
              <span>info@tanjuangbaringinutara.go.id</span>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-content">
          <p className="copyright">&copy; {new Date().getFullYear()} Pemerintahan Nagari Tanjuang Baringin Utara.</p>
        </div>
      </div>
    </footer>
  );
}
