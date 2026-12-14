'use client';

import { useState, useEffect } from 'react';

export default function PotensiUMKMPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('semua');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam) setActiveFilter(tabParam);
    }
  }, []);

  useEffect(() => {
    async function loadData() {
      try {
        const [potentialsRes, umkmRes] = await Promise.all([
          fetch('/api/potentials'),
          fetch('/api/umkm'),
        ]);
        const potentials = potentialsRes.ok ? await potentialsRes.json() : [];
        const umkmList = umkmRes.ok ? await umkmRes.json() : [];

        const mappedPotentials = potentials.map(p => ({
          id: p.id,
          type: 'potensi',
          kategori: p.kategori,
          judul: p.judul,
          gambar: p.gambar,
          deskripsi: p.deskripsi,
        }));

        const mappedUmkm = umkmList.map(u => ({
          id: u.id,
          type: 'umkm',
          kategori: u.kategori,
          judul: u.nama,
          pemilik: u.pemilik,
          kontak: u.kontak,
          harga: u.harga,
          gambar: u.gambar,
          deskripsi: u.deskripsi,
          qris: u.qris,
        }));

        setItems([...mappedPotentials, ...mappedUmkm]);
      } catch (err) {
        console.error('[potensi] Failed to load potentials/UMKM:', err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filterTabs = [
    { id: 'semua', label: 'Semua' },
    { id: 'potensi', label: 'Potensi Desa' },
    { id: 'umkm', label: 'UMKM' },
  ];

  const filteredItems = items.filter(item => {
    if (activeFilter === 'semua') return true;
    return item.type === activeFilter;
  });

  return (
    <div className="potensi-page">
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Produk & Potensi Lokal</span>
          <h1>Potensi & UMKM</h1>
          <p>Jelajahi potensi desa dan dukung ekonomi lokal melalui produk unggulan, kuliner khas, dan kerajinan tangan masyarakat Nagari.</p>
        </div>
      </header>

      <section className="section-padding grid-section" style={{ background: 'linear-gradient(to bottom, var(--bg-color) 0%, #ffffff 15%, #ffffff 100%)' }}>
        <div className="container">

          <div className="filter-tabs-container">
            {filterTabs.map(tab => (
              <button
                key={tab.id}
                className={`filter-tab-btn ${activeFilter === tab.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center" style={{ padding: '48px 0' }}>Memuat data...</div>
          ) : (
            <div className="items-list">
              {filteredItems.map(item => (
                <div key={item.id} className="item-row-card fade-in">
                  <div className="item-row-img">
                    <img src={item.gambar} alt={item.judul} />
                  </div>

                  <div className="item-row-body">
                    <div className="item-row-header">
                      <h3>{item.judul}</h3>
                      <span className={`status-badge ${item.type === 'umkm' ? 'stock-high' : 'stock-low'}`}>
                        {item.kategori}
                      </span>
                    </div>

                    <p className="item-row-desc">{item.deskripsi}</p>

                    <div className="item-row-footer">
                      <span className="item-row-price">{item.type === 'umkm' ? item.harga : ''}</span>
                      {item.type === 'umkm' && item.kontak && (
                        <a
                          href={`https://wa.me/${item.kontak.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-circle-wa"
                          title="Beli via WhatsApp"
                        >
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && filteredItems.length === 0 && (
            <div className="no-items text-center">
              <p>Tidak ada potensi atau produk pada kategori ini.</p>
            </div>
          )}
        </div>
      </section>


      <style jsx>{`
        .page-banner {
          height: 40vh;
          position: relative;
          background-image: url('/images/pemandangan.jpg');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          color: #ffffff;
          padding-top: 80px;
        }
        .banner-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(180deg, rgba(18, 59, 43, 0.95) 0%, rgba(18, 59, 43, 0.8) 100%);
          z-index: 1;
        }
        .banner-content { position: relative; z-index: 2; }
        .banner-content h1 { font-size: 48px; color: #ffffff; margin-bottom: 12px; }
        .banner-content p { font-size: 16px; opacity: 0.9; max-width: 600px; }
        .filter-tabs-container { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin-bottom: 56px; }
        .filter-tab-btn {
          padding: 10px 24px; background: #ffffff; border: 1px solid var(--border-color);
          border-radius: 30px; font-family: var(--font-display); font-weight: 600;
          font-size: 14px; color: var(--text-color); cursor: pointer; transition: var(--transition);
        }
        .filter-tab-btn:hover { border-color: var(--primary-color); color: var(--primary-color); transform: translateY(-1px); }
        .filter-tab-btn.active { background: var(--primary-color); color: #ffffff; border-color: var(--primary-color); box-shadow: 0 4px 12px rgba(18, 59, 43, 0.15); }
        .items-list { display: flex; flex-direction: column; gap: 20px; width: 100%; }
        .item-row-card {
          background: #ffffff; border-radius: var(--radius-md); overflow: hidden; display: flex;
          flex-direction: row; align-items: center; padding: 16px; transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.04); gap: 24px;
        }
        .item-row-card:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0,0,0,0.08); }
        .item-row-img { width: 140px; height: 140px; border-radius: 12px; overflow: hidden; flex-shrink: 0; background: #f8fafc; }
        .item-row-img img { width: 100%; height: 100%; object-fit: cover; }
        .item-row-body { flex: 1; display: flex; flex-direction: column; justify-content: space-between; height: 100%; padding: 8px 0; }
        .item-row-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
        .item-row-header h3 { font-size: 18px; color: #1e293b; margin: 0; font-weight: 700; }
        .status-badge { font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 20px; white-space: nowrap; }
        .status-badge.stock-high { background-color: #dcfce7; color: #166534; }
        .status-badge.stock-low { background-color: #fef08a; color: #854d0e; }
        .item-row-desc { color: #64748b; font-size: 14px; line-height: 1.5; margin: 0 0 16px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .item-row-footer { display: flex; justify-content: space-between; align-items: center; }
        .item-row-price { font-size: 18px; font-weight: 700; color: var(--accent-dark); }
        .btn-circle-wa {
          width: 40px; height: 40px; border-radius: 50%; background-color: var(--accent-dark); color: #ffffff;
          display: flex; align-items: center; justify-content: center; transition: all 0.2s ease;
          box-shadow: 0 4px 10px rgba(176, 139, 32, 0.4);
        }
        .btn-circle-wa:hover { background-color: #8C6C16; transform: scale(1.05); }
        @media (max-width: 640px) {
          .item-row-card { flex-direction: column; align-items: flex-start; }
          .item-row-img { width: 100%; height: 200px; }
          .item-row-body { width: 100%; }
        }
        .no-items { padding: 48px 0; color: var(--text-muted); font-size: 18px; }
        .fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
