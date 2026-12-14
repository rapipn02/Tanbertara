'use client';

import { useState, useEffect } from 'react';

export default function AdminTransparansiDana() {
  const [rows, setRows] = useState([]);
  const [selectedTahun, setSelectedTahun] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const res = await fetch('/api/transparansi-dana');
      if (res.ok) {
        const data = await res.json();
        setRows(data);
        if (data.length > 0 && !data.some(r => r.tahun === selectedTahun)) {
          setSelectedTahun(Math.max(...data.map(r => r.tahun)));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const rowsTahunIni = rows.filter(r => r.tahun === selectedTahun).sort((a, b) => a.urutan - b.urutan);
  const tahunList = [...new Set(rows.map(r => r.tahun))].sort((a, b) => b - a);

  const saveRow = async (row) => {
    try {
      const res = await fetch(`/api/transparansi-dana/${row.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(row),
      });
      if (!res.ok) alert('Gagal menyimpan baris');
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  const updateRowField = (id, field, value) => {
    setRows(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const addRow = async () => {
    try {
      const res = await fetch('/api/transparansi-dana', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tahun: selectedTahun, kategori: 'Kategori Baru', anggaran: 0, realisasi: 0, urutan: rowsTahunIni.length }),
      });
      if (res.ok) {
        loadAll();
      } else {
        alert('Gagal menambah kategori');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  const deleteRow = async (id) => {
    if (!confirm('Hapus kategori ini?')) return;
    try {
      const res = await fetch(`/api/transparansi-dana/${id}`, { method: 'DELETE' });
      if (res.ok) {
        loadAll();
      } else {
        alert('Gagal menghapus kategori');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Memuat data...</div>;

  const inputStyle = { padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '4px', minWidth: 0, boxSizing: 'border-box' };

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 0 }}>Transparansi Dana</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <label style={{ fontWeight: 'bold' }}>Tahun:</label>
          <input
            type="number"
            value={selectedTahun}
            onChange={(e) => setSelectedTahun(parseInt(e.target.value, 10) || new Date().getFullYear())}
            style={{ ...inputStyle, width: '100px' }}
          />
          {tahunList.length > 0 && (
            <select value={selectedTahun} onChange={(e) => setSelectedTahun(parseInt(e.target.value, 10))} style={inputStyle}>
              {tahunList.map(tahun => <option key={tahun} value={tahun}>{tahun}</option>)}
            </select>
          )}
        </div>
      </div>

      <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginTop: 0, marginBottom: '1rem' }}>Kategori Dana Tahun {selectedTahun}</h2>

        <div style={{ overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 'bold', color: '#6b7280', padding: '0 0.5rem', marginBottom: '0.25rem', minWidth: '760px' }}>
          <div style={{ flex: 2 }}>Kategori</div>
          <div style={{ flex: 1 }}>Anggaran (Rp)</div>
          <div style={{ flex: 1 }}>Realisasi (Rp)</div>
          <div style={{ flex: 2 }}>Keterangan</div>
          <div style={{ width: '70px' }}>Urutan</div>
          <div style={{ width: '80px' }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '760px' }}>
          {rowsTahunIni.map(row => (
            <div key={row.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <input
                type="text"
                value={row.kategori}
                onChange={(e) => updateRowField(row.id, 'kategori', e.target.value)}
                onBlur={() => saveRow(row)}
                style={{ ...inputStyle, flex: 2 }}
              />
              <input
                type="number"
                value={row.anggaran}
                onChange={(e) => updateRowField(row.id, 'anggaran', parseFloat(e.target.value) || 0)}
                onBlur={() => saveRow(row)}
                style={{ ...inputStyle, flex: 1 }}
              />
              <input
                type="number"
                value={row.realisasi}
                onChange={(e) => updateRowField(row.id, 'realisasi', parseFloat(e.target.value) || 0)}
                onBlur={() => saveRow(row)}
                style={{ ...inputStyle, flex: 1 }}
              />
              <input
                type="text"
                placeholder="opsional"
                value={row.keterangan || ''}
                onChange={(e) => updateRowField(row.id, 'keterangan', e.target.value)}
                onBlur={() => saveRow(row)}
                style={{ ...inputStyle, flex: 2 }}
              />
              <input
                type="number"
                value={row.urutan}
                onChange={(e) => updateRowField(row.id, 'urutan', parseInt(e.target.value, 10) || 0)}
                onBlur={() => saveRow(row)}
                style={{ ...inputStyle, width: '70px' }}
              />
              <button type="button" onClick={() => deleteRow(row.id)}
                style={{ width: '80px', padding: '0.5rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Hapus
              </button>
            </div>
          ))}
          {rowsTahunIni.length === 0 && (
            <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>Belum ada kategori untuk tahun {selectedTahun}.</p>
          )}
        </div>
        </div>

        <button type="button" onClick={addRow}
          style={{ marginTop: '1rem', padding: '0.5rem 1rem', backgroundColor: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.875rem' }}>
          + Tambah Kategori
        </button>
      </div>
    </div>
  );
}
