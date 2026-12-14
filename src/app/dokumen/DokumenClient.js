"use client";

import { useState } from 'react';
import { formatTanggalIndonesia } from '@/lib/dateFormat';

export default function DokumenClient({ dokumenList }) {
  const [activeFilter, setActiveFilter] = useState('Produk Hukum');

  const filteredDokumen = dokumenList.filter(doc => {
    // We do a loose match or exact match depending on what's in the database
    // The user said "produk hukum, dan layanan publik nagari"
    // Let's just match the exact strings or if the backend sends exactly these.
    // However, if the backend has other categories, they might not show up.
    // The prompt says "2 kategori ini saja ibarat filter"
    if (activeFilter === 'Produk Hukum') {
      return doc.kategori.toLowerCase().includes('hukum') || doc.kategori.toLowerCase().includes('peraturan') || doc.kategori === 'Produk Hukum';
    } else if (activeFilter === 'Layanan Publik Nagari') {
      return doc.kategori.toLowerCase().includes('layanan') || doc.kategori.toLowerCase().includes('publik') || doc.kategori === 'Layanan Publik Nagari';
    }
    return true; // fallback
  });

  // To be perfectly aligned with the request, let's just assume the categories are exactly that.
  // Wait, the user might update the backend to use these exact categories. 
  // Let's just filter by exact string but fallback to some loose matching if needed, or just strict equality.
  // Actually, I'll just use exact string matching for the tabs, but maybe fallback to what the DB has.
  // Let's just do exact string matching. If it's not one of those, it doesn't show in the current tab.
  // Better to just filter by exact text "Produk Hukum" and "Layanan Publik Nagari".
  
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '32px' }}>
        <button
          onClick={() => handleFilterChange('Produk Hukum')}
          style={{
            padding: '10px 24px',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            background: activeFilter === 'Produk Hukum' ? 'var(--primary-color)' : 'var(--bg-secondary)',
            color: activeFilter === 'Produk Hukum' ? '#fff' : 'var(--text-color)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: activeFilter === 'Produk Hukum' ? '0 4px 12px rgba(13, 46, 34, 0.2)' : 'none'
          }}
        >
          Produk Hukum
        </button>
        <button
          onClick={() => handleFilterChange('Layanan Publik Nagari')}
          style={{
            padding: '10px 24px',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            background: activeFilter === 'Layanan Publik Nagari' ? 'var(--primary-color)' : 'var(--bg-secondary)',
            color: activeFilter === 'Layanan Publik Nagari' ? '#fff' : 'var(--text-color)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: activeFilter === 'Layanan Publik Nagari' ? '0 4px 12px rgba(13, 46, 34, 0.2)' : 'none'
          }}
        >
          Layanan Publik Nagari
        </button>
      </div>

      <div className="history-full-card glass-panel" style={{ margin: 0, padding: '24px 32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredDokumen.map((doc, idx) => (
            <div key={doc.id} style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 0',
              borderBottom: idx === filteredDokumen.length - 1 ? 'none' : '1px solid var(--border-color)',
              gap: '16px'
            }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flex: '1', minWidth: '280px' }}>
                <div>
                  <h4 style={{ color: 'var(--primary-color)', fontSize: '16px', fontWeight: '700', margin: '0 0 6px 0', lineHeight: '1.4' }}>
                    {doc.nama}
                  </h4>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
                    <span>Kategori: <strong>{doc.kategori}</strong></span>
                    <span>Diunggah: {formatTanggalIndonesia(doc.tanggal.slice(0, 10))}</span>
                    <span>Ukuran: {doc.ukuran}</span>
                  </div>
                </div>
              </div>
              <div>
                <a
                  href={doc.fileUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'var(--primary-color)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '10px 20px',
                    fontSize: '13px',
                    fontWeight: '700',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    textDecoration: 'none',
                    boxShadow: '0 4px 10px rgba(13, 46, 34, 0.15)',
                  }}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Unduh Berkas
                </a>
              </div>
            </div>
          ))}
          {filteredDokumen.length === 0 && (
            <p style={{ color: 'var(--text-muted)', padding: '24px 0' }}>Belum ada dokumen yang diunggah untuk kategori ini.</p>
          )}
        </div>
      </div>
    </>
  );
}
