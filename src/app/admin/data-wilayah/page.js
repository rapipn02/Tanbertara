'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const KELOMPOK_LABEL = { pendidikan: 'Tingkat Pendidikan', pekerjaan: 'Mata Pencaharian', agama: 'Agama' };

export default function AdminDataWilayah() {
  const [stats, setStats] = useState({
    totalPenduduk: 0, totalKK: 0, pendudukLaki: 0, pendudukPerempuan: 0,
    luasWilayah: '', batasUtara: '', batasSelatan: '', batasBarat: '', batasTimur: '',
  });
  const [breakdowns, setBreakdowns] = useState({ pendidikan: [], pekerjaan: [], agama: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const statsRes = await fetch('/api/village-stats');
      if (statsRes.ok) setStats(await statsRes.json());

      const groups = {};
      for (const kelompok of ['pendidikan', 'pekerjaan', 'agama']) {
        const res = await fetch(`/api/stat-breakdown?kelompok=${kelompok}`);
        groups[kelompok] = res.ok ? await res.json() : [];
      }
      setBreakdowns(groups);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatsSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/village-stats', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stats),
      });
      if (res.ok) {
        alert('Statistik berhasil disimpan');
      } else {
        alert('Gagal menyimpan statistik');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    } finally {
      setSaving(false);
    }
  };

  const saveBreakdownRow = async (row) => {
    try {
      const res = await fetch(`/api/stat-breakdown/${row.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(row),
      });
      if (!res.ok) alert('Gagal menyimpan baris');
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  const updateRowField = (kelompok, id, field, value) => {
    setBreakdowns(prev => ({
      ...prev,
      [kelompok]: prev[kelompok].map(r => r.id === id ? { ...r, [field]: value } : r),
    }));
  };

  const addRow = async (kelompok) => {
    try {
      const res = await fetch('/api/stat-breakdown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kelompok, nama: 'Baru', jumlah: 0, urutan: breakdowns[kelompok].length }),
      });
      if (res.ok) {
        loadAll();
      } else {
        alert('Gagal menambah baris');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  const deleteRow = async (kelompok, id) => {
    if (!confirm('Hapus baris ini?')) return;
    try {
      const res = await fetch(`/api/stat-breakdown/${id}`, { method: 'DELETE' });
      if (res.ok) {
        loadAll();
      } else {
        alert('Gagal menghapus baris');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Memuat data...</div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Data Wilayah</h1>
        <Link href="/admin/data-wilayah/jorong" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--accent-color)', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
          Kelola Jorong &rarr;
        </Link>
      </div>

      <form onSubmit={handleStatsSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>Statistik Kependudukan</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Total Penduduk</label>
            <input type="number" value={stats.totalPenduduk} onChange={(e) => setStats({ ...stats, totalPenduduk: parseInt(e.target.value, 10) || 0 })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Total KK</label>
            <input type="number" value={stats.totalKK} onChange={(e) => setStats({ ...stats, totalKK: parseInt(e.target.value, 10) || 0 })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Penduduk Laki-Laki</label>
            <input type="number" value={stats.pendudukLaki} onChange={(e) => setStats({ ...stats, pendudukLaki: parseInt(e.target.value, 10) || 0 })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Penduduk Perempuan</label>
            <input type="number" value={stats.pendudukPerempuan} onChange={(e) => setStats({ ...stats, pendudukPerempuan: parseInt(e.target.value, 10) || 0 })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Luas Wilayah</label>
          <input type="text" placeholder="Contoh: 12.4 km²" value={stats.luasWilayah} onChange={(e) => setStats({ ...stats, luasWilayah: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Batas Utara</label>
            <input type="text" value={stats.batasUtara} onChange={(e) => setStats({ ...stats, batasUtara: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Batas Selatan</label>
            <input type="text" value={stats.batasSelatan} onChange={(e) => setStats({ ...stats, batasSelatan: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Batas Barat</label>
            <input type="text" value={stats.batasBarat} onChange={(e) => setStats({ ...stats, batasBarat: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Batas Timur</label>
            <input type="text" value={stats.batasTimur} onChange={(e) => setStats({ ...stats, batasTimur: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
        </div>

        <button type="submit" disabled={saving}
          style={{ padding: '1rem', backgroundColor: saving ? '#9ca3af' : 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: saving ? 'not-allowed' : 'pointer' }}>
          {saving ? 'Menyimpan...' : 'Simpan Statistik'}
        </button>
      </form>

      {['pendidikan', 'pekerjaan', 'agama'].map(kelompok => (
        <div key={kelompok} style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginTop: 0, marginBottom: '1rem' }}>{KELOMPOK_LABEL[kelompok]}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {breakdowns[kelompok].map(row => (
              <div key={row.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input
                  type="text"
                  value={row.nama}
                  onChange={(e) => updateRowField(kelompok, row.id, 'nama', e.target.value)}
                  onBlur={() => saveBreakdownRow(row)}
                  style={{ flex: 2, padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '4px' }}
                />
                <input
                  type="number"
                  value={row.jumlah}
                  onChange={(e) => updateRowField(kelompok, row.id, 'jumlah', parseInt(e.target.value, 10) || 0)}
                  onBlur={() => saveBreakdownRow(row)}
                  style={{ flex: 1, padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '4px' }}
                />
                <button type="button" onClick={() => deleteRow(kelompok, row.id)}
                  style={{ padding: '0.5rem 0.8rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => addRow(kelompok)}
            style={{ marginTop: '0.75rem', padding: '0.5rem 1rem', backgroundColor: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.875rem' }}>
            + Tambah Baris
          </button>
        </div>
      ))}
    </div>
  );
}
