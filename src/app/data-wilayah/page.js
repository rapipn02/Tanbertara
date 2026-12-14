"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, Label } from 'recharts';

function withPersen(rows) {
  const total = rows.reduce((sum, r) => sum + r.jumlah, 0) || 1;
  return rows.map(r => ({ ...r, persen: Math.round((r.jumlah / total) * 100) }));
}

export default function DataWilayahPage() {
  const [villageStats, setVillageStats] = useState(null);
  const [pendidikan, setPendidikan] = useState([]);
  const [pekerjaan, setPekerjaan] = useState([]);
  const [jorongList, setJorongList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAll() {
      try {
        const [statsRes, pendidikanRes, pekerjaanRes, jorongRes] = await Promise.all([
          fetch('/api/village-stats'),
          fetch('/api/stat-breakdown?kelompok=pendidikan'),
          fetch('/api/stat-breakdown?kelompok=pekerjaan'),
          fetch('/api/jorong'),
        ]);

        if (statsRes.ok) setVillageStats(await statsRes.json());
        if (pendidikanRes.ok) setPendidikan(withPersen(await pendidikanRes.json()));
        if (pekerjaanRes.ok) setPekerjaan(withPersen(await pekerjaanRes.json()));
        if (jorongRes.ok) setJorongList(await jorongRes.json());
      } catch (err) {
        console.error('[data-wilayah] Failed to load:', err.message);
      } finally {
        setLoading(false);
      }
    }
    loadAll();
  }, []);

  if (loading || !villageStats) {
    return <div style={{ padding: '4rem', textAlign: 'center' }}>Memuat data...</div>;
  }

  const stats = {
    totalPenduduk: villageStats.totalPenduduk,
    totalKK: villageStats.totalKK,
    gender: [
      { nama: "Laki-Laki", jumlah: villageStats.pendudukLaki },
      { nama: "Perempuan", jumlah: villageStats.pendudukPerempuan },
    ],
    pendidikan,
    pekerjaan,
  };

  return (
    <div className="kependudukan-page">
      
      {/* Page Banner */}
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Data & Wilayah</span>
          <h1>Data & Peta Wilayah</h1>
          <p>Statistik kependudukan, profil geografis, dan pembagian administratif Nagari Tanjuang Baringin Utara</p>
        </div>
      </header>

      <section className="section-padding" style={{ background: 'linear-gradient(to bottom, var(--bg-color) 0%, var(--bg-secondary) 100%)' }}>
        <div className="container dash-container">
        
        <h2 className="section-title" style={{ marginBottom: '24px', fontSize: '24px' }}>Data Kependudukan</h2>
        
        {/* Top Grid: Main Balance & Metrics */}
        <div className="dash-top-grid">
          
          {/* Main Balance Card (Total Penduduk) */}
          <div className="dash-card dash-card-dark" style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="dash-card-title">
              Total Penduduk
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </div>
            <div className="dash-card-value">{stats.totalPenduduk.toLocaleString('id-ID')}</div>
            <div className="dash-card-subtitle">
              <span className="dash-badge-up">↑ 2.4%</span>
              dari tahun lalu
            </div>
            

          </div>

          {/* Metric Cards Grid */}
          <div className="dash-metrics-grid">
            
            {/* KK Card */}
            <div className="dash-card dash-card-accent" style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="dash-card-title">
                Total KK
                <div className="dash-icon-box">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                </div>
              </div>
              <div className="dash-card-value">{stats.totalKK.toLocaleString('id-ID')}</div>
              <div className="dash-card-subtitle">
                <span className="dash-badge-up">↑ 1.2%</span> Tercatat aktif
              </div>
            </div>

            {/* Proporsi Gender */}
            <div className="dash-card" style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="dash-card-title">Proporsi Gender</div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', minHeight: '110px', marginTop: '16px' }}>
                <div style={{ width: '50%', height: '100%', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none', zIndex: 10 }}>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-color)', lineHeight: '1', marginBottom: '2px' }}>{stats.totalPenduduk.toLocaleString('id-ID')}</span>
                    <span style={{ fontSize: '8px', color: 'var(--text-muted)' }}>Total Jiwa</span>
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={stats.gender} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="jumlah" nameKey="nama" stroke="none">
                        {stats.gender.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--primary-color)' : 'var(--accent-color)'} />
                        ))}
                      </Pie>
                      <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} formatter={(value) => `${value.toLocaleString('id-ID')} Jiwa`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ width: '50%', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '16px' }}>
                  {stats.gender.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-color)' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: idx === 0 ? 'var(--primary-color)' : 'var(--accent-color)' }}></div>
                      <span>{item.nama} <span style={{ color: 'var(--text-muted)' }}>({item.jumlah.toLocaleString('id-ID')} jiwa)</span></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Chart & Lists Area */}
        <div className="dash-chart-area">
          
          {/* Bar Chart (Pendidikan) */}
          <div className="dash-card">
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-color)', margin: 0 }}>Tingkat Pendidikan</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>Distribusi tingkat pendidikan warga tahun ini</p>
            
            <div style={{ width: '100%', height: '220px', marginTop: '16px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.pendidikan} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="nama" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <RechartsTooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="jumlah" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* List (Pekerjaan) */}
          <div className="dash-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-color)', margin: 0 }}>Mata Pencaharian</h3>
              <div style={{ padding: '6px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}>Filter</div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '16px', flex: 1, justifyContent: 'center' }}>
              <div style={{ width: '100%', height: '220px', position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.pekerjaan}
                      cx="30%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="jumlah"
                      nameKey="nama"
                      stroke="none"
                      label={({ percent }) => (percent ? `${(percent * 100).toFixed(0)}%` : '')}
                      labelLine={false}
                      style={{ fontSize: '10px', fontWeight: 'bold' }}
                    >
                      {stats.pekerjaan.map((entry, index) => {
                        const colors = ['#8C6C16', 'var(--accent-dark)', 'var(--accent-color)', 'var(--accent-light)', '#F3E1A6'];
                        return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                      })}
                    </Pie>
                    <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} formatter={(value) => `${value.toLocaleString('id-ID')} Jiwa`} />
                    <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '12px' }} formatter={(value) => {
                      const item = stats.pekerjaan.find(x => x.nama === value);
                      const count = item ? item.jumlah : 0;
                      return `${value} (${count.toLocaleString('id-ID')} jiwa)`;
                    }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
          Data Peta & Wilayah Geografis (With Background Pattern)
          ══════════════════════════════════════ */}
        <div style={{ position: 'relative' }}>
          {/* Diamond Pattern Background */}
          <div style={{
            position: 'absolute',
            left: '50%',
            right: '50%',
            marginLeft: '-50vw',
            marginRight: '-50vw',
            width: '100vw',
            height: '400px',
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%230d2e22\' fill-opacity=\'1\'%3E%3Cpath d=\'M30 0L60 30L30 60L0 30L30 0zM30 15L45 30L30 45L15 30L30 15z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '60px 60px',
            opacity: 0.04,
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
            pointerEvents: 'none',
            zIndex: 0,
            top: '-20px'
          }}></div>

          <div className="text-center" style={{ marginBottom: '48px', position: 'relative', zIndex: 1, paddingTop: '40px' }}>
            <span className="section-tag" style={{ color: 'var(--primary-color)' }}>INFORMASI LOKASI</span>
            <h2 className="section-title">Data Peta & Wilayah</h2>
            <p className="section-desc" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-muted)' }}>Statistik luasan area dan batas-batas geografis wilayah nagari</p>
          </div>
        </div>

        {/* Map and Details Unified Block */}
        <div className="dash-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', padding: '32px', '@media (max-width: 768px)': { gridTemplateColumns: '1fr' } }}>
          
          {/* Left Column: Keterangan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-color)', marginBottom: '12px' }}>Keterangan Wilayah Geografis</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
                Nagari Tanjuang Baringin Utara memiliki luas administratif sekitar <strong style={{ color: 'var(--primary-color)' }}>{villageStats.luasWilayah}</strong> yang terbagi atas {jorongList.length} Jorong utama. Berada di bawah Kecamatan Lubuk Sikaping, nagari ini berbatasan langsung dengan Nagari Sundata di sebelah timur dan Nagari Pauah di sebelah selatan.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ padding: '16px', background: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Batas Utara & Selatan</div>
                <div style={{ fontSize: '14px', color: 'var(--text-color)', marginBottom: '4px' }}><strong>Utara:</strong> {villageStats.batasUtara}</div>
                <div style={{ fontSize: '14px', color: 'var(--text-color)' }}><strong>Selatan:</strong> {villageStats.batasSelatan}</div>
              </div>
              <div style={{ padding: '16px', background: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Batas Barat & Timur</div>
                <div style={{ fontSize: '14px', color: 'var(--text-color)', marginBottom: '4px' }}><strong>Barat:</strong> {villageStats.batasBarat}</div>
                <div style={{ fontSize: '14px', color: 'var(--text-color)' }}><strong>Timur:</strong> {villageStats.batasTimur}</div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-color)', marginBottom: '16px' }}>Pembagian {jorongList.length} Jorong</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {jorongList.map((item, idx) => (
                  <div key={idx} style={{ padding: '16px', background: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-color)', marginBottom: '4px' }}>{item.nama}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.deskripsi}</div>
                    </div>
                    <div style={{ padding: '4px 12px', background: 'rgba(141, 198, 63, 0.1)', color: 'var(--accent-dark)', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}>{item.luasan}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps */}
          <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', minHeight: '500px' }}>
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
    </div>
  );
}
