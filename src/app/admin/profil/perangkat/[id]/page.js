'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminPerangkatForm({ params }) {
  const { id } = use(params);
  const isEdit = id !== 'new';
  const router = useRouter();

  const [formData, setFormData] = useState({
    nama: '',
    jabatan: '',
    level: 3,
    foto: '',
    sambutan: '',
    urutan: 0,
    parentId: '',
  });

  const [level3Options, setLevel3Options] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch('/api/perangkat')
      .then(res => res.json())
      .then(data => setLevel3Options(data.filter(p => p.level === 3)))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/perangkat/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            nama: data.nama || '',
            jabatan: data.jabatan || '',
            level: data.level || 3,
            foto: data.foto || '',
            sambutan: data.sambutan || '',
            urutan: data.urutan || 0,
            parentId: data.parentId || '',
          });
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [id, isEdit]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: data });
      const result = await res.json();
      if (result.success) {
        setFormData({ ...formData, foto: result.url });
      } else {
        alert('Gagal mengunggah foto');
      }
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan jaringan');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const url = isEdit ? `/api/perangkat/${id}` : '/api/perangkat';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/profil/perangkat');
        router.refresh();
      } else {
        alert('Gagal menyimpan perangkat');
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
      <Link href="/admin/profil/perangkat" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Batal & Kembali</Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>{isEdit ? 'Edit Perangkat' : 'Tambah Perangkat Nagari'}</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nama Lengkap</label>
          <input type="text" value={formData.nama} onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Jabatan</label>
            <input type="text" value={formData.jabatan} onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} required />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Level Struktur</label>
            <select value={formData.level} onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value, 10) })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}>
              <option value={1}>1 — Wali Nagari</option>
              <option value={2}>2 — Sekretaris</option>
              <option value={3}>3 — Kepala Bagian / Kasi</option>
              <option value={4}>4 — Staf Pelaksana</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Urutan Tampil (angka lebih kecil tampil lebih dulu)</label>
          <input type="number" value={formData.urutan} onChange={(e) => setFormData({ ...formData, urutan: parseInt(e.target.value, 10) || 0 })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Foto</label>
          {formData.foto && (
            <div style={{ marginBottom: '1rem' }}>
              <img src={formData.foto} alt="Preview" style={{ height: '150px', borderRadius: '4px', objectFit: 'cover' }} />
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'block' }} />
          {uploading && <span style={{ color: 'var(--primary-light)', fontSize: '0.875rem' }}>Mengunggah...</span>}
        </div>

        {formData.level === 1 && (
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Sambutan (khusus Wali Nagari)</label>
            <textarea value={formData.sambutan} onChange={(e) => setFormData({ ...formData, sambutan: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '100px' }} />
          </div>
        )}

        {formData.level === 4 && (
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Atasan (Kepala Bagian / Kasi)</label>
            <select value={formData.parentId} onChange={(e) => setFormData({ ...formData, parentId: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}>
              <option value="">Tidak ada</option>
              {level3Options.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.nama} — {opt.jabatan}</option>
              ))}
            </select>
          </div>
        )}

        <button type="submit" disabled={saving || uploading}
          style={{ padding: '1rem', backgroundColor: (saving || uploading) ? '#9ca3af' : 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: (saving || uploading) ? 'not-allowed' : 'pointer', marginTop: '1rem' }}>
          {saving ? 'Menyimpan...' : 'Simpan Perangkat'}
        </button>

      </form>
    </div>
  );
}
