'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminAgendaForm({ params }) {
  const { id } = use(params);
  const isEdit = id !== 'new';
  const router = useRouter();

  const [formData, setFormData] = useState({
    judul: '',
    kategori: 'Pemerintahan',
    tanggal: '',
    waktu: '',
    lokasi: '',
    deskripsi: '',
    gambar: ''
  });

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/agenda/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            judul: data.judul || '',
            kategori: data.kategori || 'Pemerintahan',
            tanggal: data.tanggal ? data.tanggal.slice(0, 10) : '',
            waktu: data.waktu || '',
            lokasi: data.lokasi || '',
            deskripsi: data.deskripsi || '',
            gambar: data.gambar || ''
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
        setFormData({ ...formData, gambar: result.url });
      } else {
        alert('Gagal mengunggah gambar');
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

    const url = isEdit ? `/api/agenda/${id}` : '/api/agenda';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/agenda');
        router.refresh();
      } else {
        alert('Gagal menyimpan agenda');
        setSaving(false);
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Memuat data...</div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)', maxWidth: '800px', margin: '0 auto' }}>
      <Link href="/admin/agenda" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Batal & Kembali</Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>{isEdit ? 'Edit Agenda' : 'Tambah Agenda Baru'}</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Judul Kegiatan</label>
          <input
            type="text"
            value={formData.judul}
            onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Kategori</label>
            <select
              value={formData.kategori}
              onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            >
              <option value="Pemerintahan">Pemerintahan</option>
              <option value="Sosial & Lingkungan">Sosial & Lingkungan</option>
              <option value="Budaya & Ekonomi">Budaya & Ekonomi</option>
              <option value="Kesehatan">Kesehatan</option>
              <option value="Kegiatan">Kegiatan Lainnya</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Tanggal</label>
            <input
              type="date"
              value={formData.tanggal}
              onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              required
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Waktu</label>
            <input
              type="text"
              placeholder="Contoh: 09:00 WIB - Selesai"
              value={formData.waktu}
              onChange={(e) => setFormData({ ...formData, waktu: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Lokasi</label>
            <input
              type="text"
              value={formData.lokasi}
              onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              required
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Foto Kegiatan</label>
          {formData.gambar && (
            <div style={{ marginBottom: '1rem' }}>
              <img src={formData.gambar} alt="Preview" style={{ height: '150px', borderRadius: '4px', objectFit: 'cover' }} />
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'block' }} />
          {uploading && <span style={{ color: 'var(--primary-light)', fontSize: '0.875rem' }}>Mengunggah...</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Deskripsi</label>
          <textarea
            value={formData.deskripsi}
            onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '120px' }}
            required
          />
        </div>

        <button
          type="submit"
          disabled={saving || uploading}
          style={{
            padding: '1rem',
            backgroundColor: (saving || uploading) ? '#9ca3af' : 'var(--primary-color)',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: (saving || uploading) ? 'not-allowed' : 'pointer',
            marginTop: '1rem'
          }}
        >
          {saving ? 'Menyimpan...' : 'Simpan Agenda'}
        </button>

      </form>
    </div>
  );
}
