'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminJorongForm({ params }) {
  const { id } = use(params);
  const isEdit = id !== 'new';
  const router = useRouter();

  const [formData, setFormData] = useState({
    nama: '', deskripsi: '', luasan: '', luasArea: 0, status: '', urutan: 0,
  });

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/jorong/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            nama: data.nama || '',
            deskripsi: data.deskripsi || '',
            luasan: data.luasan || '',
            luasArea: data.luasArea || 0,
            status: data.status || '',
            urutan: data.urutan || 0,
          });
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const url = isEdit ? `/api/jorong/${id}` : '/api/jorong';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/data-wilayah/jorong');
        router.refresh();
      } else {
        alert('Gagal menyimpan jorong');
        setSaving(false);
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Memuat data...</div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)', maxWidth: '700px', margin: '0 auto' }}>
      <Link href="/admin/data-wilayah/jorong" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Batal & Kembali</Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>{isEdit ? 'Edit Jorong' : 'Tambah Jorong'}</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nama Jorong</label>
          <input type="text" value={formData.nama} onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Deskripsi</label>
          <textarea value={formData.deskripsi} onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '100px' }} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Luasan (teks tampilan)</label>
            <input type="text" placeholder="Contoh: 4.2 km²" value={formData.luasan} onChange={(e) => setFormData({ ...formData, luasan: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} required />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Luas Area (angka, km²)</label>
            <input type="number" step="0.1" value={formData.luasArea} onChange={(e) => setFormData({ ...formData, luasArea: parseFloat(e.target.value) || 0 })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Status</label>
            <input type="text" placeholder="Contoh: Padat Penduduk" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Urutan Tampil</label>
            <input type="number" value={formData.urutan} onChange={(e) => setFormData({ ...formData, urutan: parseInt(e.target.value, 10) || 0 })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
          </div>
        </div>

        <button type="submit" disabled={saving}
          style={{ padding: '1rem', backgroundColor: saving ? '#9ca3af' : 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: saving ? 'not-allowed' : 'pointer', marginTop: '1rem' }}>
          {saving ? 'Menyimpan...' : 'Simpan Jorong'}
        </button>

      </form>
    </div>
  );
}
