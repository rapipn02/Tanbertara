'use client';

import { useState } from 'react';

export default function KontakPage() {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    subjek: '',
    pesan: '',
    // Umpan bot. Disembunyikan dari pengguna; kalau terisi, kiriman diabaikan
    // di sisi server. Lihat src/app/api/contact/route.js
    website: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.email || !formData.pesan) {
      alert('Mohon isi semua field yang wajib.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ nama: '', email: '', subjek: '', pesan: '', website: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        const result = await res.json();
        alert(result.error || 'Gagal mengirim pesan. Silakan coba lagi.');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan. Silakan coba lagi.');
    } finally {
      setSending(false);
    }
  };

  const kontakInfo = [
    {
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      judul: "Alamat Kantor",
      detail: "Kantor Wali Nagari Tanjuang Baringin Utara, Kec. Lubuk Sikaping, Kab. Pasaman, Sumatera Barat, 26318"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      judul: "Nomor WhatsApp",
      detail: "+62 812-3456-7890 (Layanan Informasi Publik)",
      actionText: "Chat WhatsApp",
      actionUrl: "https://wa.me/6281234567890"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      judul: "E-mail Resmi",
      detail: "info@tanjuangbaringinutara.go.id",
      actionText: "Kirim E-mail",
      actionUrl: "mailto:info@tanjuangbaringinutara.go.id"
    }
  ];

  return (
    <div className="kontak-page">
      {/* Page Banner */}
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Hubungi Kami</span>
          <h1>Hubungi Layanan Publik</h1>
          <p>Kami siap membantu Anda mendapatkan informasi seputar administrasi, potensi, dan pelayanan publik Nagari Tanjuang Baringin Utara.</p>
        </div>
      </header>

      {/* Main Grid Contact Section */}
      <section className="section-padding" style={{ 
        background: 'linear-gradient(to bottom, rgba(250, 249, 245, 0.92) 0%, rgba(235, 231, 223, 0.95) 100%), url("/images/motif_square.png"), url("/images/motif_square.png"), url("/images/motif_square.png")',
        backgroundSize: 'cover, 550px 550px, 550px 550px, 550px 550px',
        backgroundRepeat: 'no-repeat, no-repeat, no-repeat, no-repeat',
        backgroundPosition: 'center, left -100px top -100px, right -100px center, left -100px bottom -100px'
      }}>
        <div className="container">
          
          <div className="contact-grid">
            
            {/* Left: Info details cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {kontakInfo.map((info, idx) => (
                <div key={idx} className="welcome-card glass-panel" style={{ padding: '24px 28px', margin: 0, display: 'grid', gridTemplateColumns: '48px 1fr', gap: '20px', alignItems: 'flex-start', borderRadius: '40px 10px 40px 10px' }}>
                  <div className="card-icon" style={{ background: 'rgba(13, 46, 34, 0.1)', color: 'var(--primary-color)', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {info.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', color: 'var(--primary-color)', fontWeight: '700', marginBottom: '8px' }}>{info.judul}</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: info.actionUrl ? '12px' : 0 }}>{info.detail}</p>
                    {info.actionUrl && (
                      <a 
                        href={info.actionUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="contact-action-btn"
                      >
                        {info.actionText} →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Contact Form */}
            <div className="history-full-card glass-panel" style={{ margin: 0, padding: '36px', borderRadius: '40px 10px 40px 10px' }}>
              <div className="card-title-row" style={{ marginBottom: '28px' }}>
                <span className="card-icon vision-icon" style={{ background: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent-dark)' }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <h2>Kirim Pesan Layanan</h2>
              </div>

              {submitted && (
                <div style={{ background: '#e6fffa', border: '1px solid #319795', color: '#234e52', padding: '16px', borderRadius: 'var(--radius-sm)', marginBottom: '24px', fontSize: '14px', fontWeight: '500' }}>
                  Pesan Anda telah dikirim! Pemerintahan Nagari akan memproses pertanyaan atau usulan Anda secepatnya. Terima kasih.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Umpan bot — tidak terlihat, tidak bisa di-tab, tidak diisi manusia. */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-row-mobile">
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--primary-color)' }}>Nama Lengkap *</label>
                    <input 
                      type="text" 
                      name="nama"
                      value={formData.nama}
                      onChange={handleChange}
                      placeholder="Contoh: Budi Pratama"
                      required
                      style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', transition: 'var(--transition)', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--primary-color)' }}>Alamat Email *</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Contoh: budi@gmail.com"
                      required
                      style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', transition: 'var(--transition)', fontSize: '14px' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--primary-color)' }}>Subjek Pesan</label>
                  <input 
                    type="text" 
                    name="subjek"
                    value={formData.subjek}
                    onChange={handleChange}
                    placeholder="Contoh: Pertanyaan Syarat KTP, Usul Pembangunan Jorong"
                    style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', transition: 'var(--transition)', fontSize: '14px' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: 'var(--primary-color)' }}>Isi Pesan / Pertanyaan *</label>
                  <textarea 
                    name="pesan"
                    value={formData.pesan}
                    onChange={handleChange}
                    placeholder="Tuliskan secara detail apa yang ingin Anda tanyakan atau sampaikan kepada perangkat desa..."
                    required
                    rows="5"
                    style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', transition: 'var(--transition)', fontSize: '14px', resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    background: sending ? '#9ca3af' : 'var(--primary-color)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '14px 28px',
                    fontSize: '14px',
                    fontWeight: '700',
                    borderRadius: 'var(--radius-sm)',
                    cursor: sending ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 12px rgba(13, 46, 34, 0.15)',
                    transition: 'var(--transition)'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {sending ? 'Mengirim...' : 'Kirim Pesan Terbuka'}
                </button>
              </form>
            </div>

          </div>

          {/* Interactive Google Map Section */}
          <div className="history-full-card glass-panel" style={{ margin: '48px 0 0 0' }}>
            <div className="card-title-row" style={{ marginBottom: '24px' }}>
              <span className="card-icon history-icon" style={{ background: 'rgba(13, 46, 34, 0.1)', color: 'var(--primary-color)' }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                  <line x1="8" y1="2" x2="8" y2="18" />
                  <line x1="16" y1="6" x2="16" y2="22" />
                </svg>
              </span>
              <h2>Peta Lokasi Kantor Wali Nagari</h2>
            </div>
            
            <div style={{ width: '100%', height: '400px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.3789972322305!2d100.1582236!3d-0.1235122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd53b47fbd8728d%3A0xf648cd90a36e6ba9!2sLubuk%20Sikaping%2C%20Kabupaten%20Pasaman%2C%20Sumatera%20Barat!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>
      </section>

      <style jsx>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 32px;
        }

        .contact-action-btn {
          display: inline-block;
          font-size: 13px;
          color: var(--accent-dark);
          font-weight: 700;
          text-decoration: none;
          transition: var(--transition);
        }

        .contact-action-btn:hover {
          color: var(--primary-color);
          transform: translateX(4px);
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 576px) {
          .form-row-mobile {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
