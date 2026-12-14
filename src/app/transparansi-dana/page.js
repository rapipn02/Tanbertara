"use client";
import { useState, useEffect, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

function formatRupiah(value) {
  return `Rp ${Math.round(value || 0).toLocaleString('id-ID')}`;
}

export default function TransparansiDanaPage() {
  const [rows, setRows] = useState([]);
  const [selectedTahun, setSelectedTahun] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/transparansi-dana');
        if (res.ok) {
          const data = await res.json();
          setRows(data);
          if (data.length > 0) {
            setSelectedTahun(Math.max(...data.map(r => r.tahun)));
          }
        }
      } catch (err) {
        console.error('[transparansi-dana] Failed to load:', err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const tahunList = useMemo(
    () => [...new Set(rows.map(r => r.tahun))].sort((a, b) => b - a),
    [rows]
  );

  const kategoriTahunIni = useMemo(
    () => rows.filter(r => r.tahun === selectedTahun).sort((a, b) => a.urutan - b.urutan),
    [rows, selectedTahun]
  );

  const ringkasan = useMemo(() => {
    const totalAnggaran = kategoriTahunIni.reduce((sum, r) => sum + r.anggaran, 0);
    const totalRealisasi = kategoriTahunIni.reduce((sum, r) => sum + r.realisasi, 0);
    return {
      totalAnggaran,
      totalRealisasi,
      totalSisa: totalAnggaran - totalRealisasi,
      persen: totalAnggaran > 0 ? Math.round((totalRealisasi / totalAnggaran) * 100) : 0,
    };
  }, [kategoriTahunIni]);

  if (loading) {
    return <div style={{ padding: '4rem', textAlign: 'center' }}>Memuat data...</div>;
  }

  return (
    <div className="transparansi-page">
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Transparansi</span>
          <h1>Transparansi Dana Nagari</h1>
          <p>Rincian anggaran dan realisasi penggunaan dana nagari per kategori</p>
        </div>
      </header>

      <section className="section-padding" style={{ background: 'linear-gradient(to bottom, var(--bg-color) 0%, var(--bg-secondary) 100%)' }}>
        <div className="container dash-container">

          {rows.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 0' }}>
              Belum ada data transparansi dana.
            </p>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
                <h2 className="section-title" style={{ margin: 0, fontSize: '24px' }}>Anggaran Tahun {selectedTahun}</h2>
                <select
                  value={selectedTahun ?? ''}
                  onChange={(e) => setSelectedTahun(parseInt(e.target.value, 10))}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', fontWeight: 600, background: 'white' }}
                >
                  {tahunList.map(tahun => (
                    <option key={tahun} value={tahun}>{tahun}</option>
                  ))}
                </select>
              </div>

              {/* Ringkasan */}
              <div className="dash-top-grid" style={{ marginBottom: '32px' }}>
                <div className="dash-card dash-card-dark">
                  <div className="dash-card-title">Total Anggaran</div>
                  <div className="dash-card-value">{formatRupiah(ringkasan.totalAnggaran)}</div>
                </div>
                <div className="dash-metrics-grid">
                  <div className="dash-card dash-card-accent">
                    <div className="dash-card-title">Total Terpakai</div>
                    <div className="dash-card-value">{formatRupiah(ringkasan.totalRealisasi)}</div>
                    <div className="dash-card-subtitle">{ringkasan.persen}% dari anggaran</div>
                  </div>
                  <div className="dash-card">
                    <div className="dash-card-title">Sisa Anggaran</div>
                    <div className="dash-card-value">{formatRupiah(ringkasan.totalSisa)}</div>
                    <div className="dash-card-subtitle">{100 - ringkasan.persen}% belum terpakai</div>
                  </div>
                </div>
              </div>

              {kategoriTahunIni.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                  Belum ada rincian kategori untuk tahun ini.
                </p>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                  {kategoriTahunIni.map(item => {
                    const sisa = Math.max(item.anggaran - item.realisasi, 0);
                    const persen = item.anggaran > 0 ? Math.round((item.realisasi / item.anggaran) * 100) : 0;
                    const pieData = [
                      { nama: 'Terpakai', jumlah: item.realisasi },
                      { nama: 'Sisa', jumlah: sisa },
                    ];
                    return (
                      <div key={item.id} className="dash-card">
                        <div className="dash-card-title">{item.kategori}</div>
                        {item.keterangan && (
                          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '-4px', marginBottom: '8px' }}>{item.keterangan}</div>
                        )}
                        <div style={{ width: '100%', height: '160px', position: 'relative' }}>
                          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none', zIndex: 10 }}>
                            <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-color)', lineHeight: 1 }}>{persen}%</span>
                            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Terpakai</span>
                          </div>
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="jumlah" nameKey="nama" stroke="none">
                                <Cell fill="var(--primary-color)" />
                                <Cell fill="var(--border-color-hover)" />
                              </Pie>
                              <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} formatter={(value) => formatRupiah(value)} />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', marginTop: '8px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Anggaran</span>
                            <strong>{formatRupiah(item.anggaran)}</strong>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Terpakai</span>
                            <strong style={{ color: 'var(--primary-color)' }}>{formatRupiah(item.realisasi)}</strong>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Sisa</span>
                            <strong>{formatRupiah(sisa)}</strong>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

        </div>
      </section>
    </div>
  );
}
