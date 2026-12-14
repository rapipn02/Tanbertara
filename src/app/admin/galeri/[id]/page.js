'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminGaleriForm({ params }) {
  const { id } = use(params);
  const isEdit = id !== 'new';
  const router = useRouter();

  const [formData, setFormData] = useState({
    url: '',
    caption: '',
    jorong: '',
    description: ''
  });

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/gallery/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            url: data.url || '',
            caption: data.caption || '',
            jorong: data.jorong || '',
            description: data.description || ''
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
        setFormData({ ...formData, url: result.url });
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

    if (!formData.url) {
      alert('Unggah gambar terlebih dahulu');
      return;
    }

    setSaving(true);

    const url = isEdit ? `/api/gallery/${id}` : '/api/gallery';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/galeri');
        router.refresh();
      } else {
        alert('Gagal menyimpan foto');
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
      <Link href="/admin/galeri" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Batal & Kembali</Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>{isEdit ? 'Edit Foto' : 'Tambah Foto Galeri'}</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Gambar</label>
          {formData.url && (
            <div style={{ marginBottom: '1rem' }}>
              <img src={formData.url} alt="Preview" style={{ height: '180px', borderRadius: '4px', objectFit: 'cover' }} />
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'block' }} />
          {uploading && <span style={{ color: 'var(--primary-light)', fontSize: '0.875rem' }}>Mengunggah...</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Judul / Caption</label>
          <input
            type="text"
            value={formData.caption}
            onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Jorong</label>
          <input
            type="text"
            placeholder="Contoh: Jorong Tanjuang Baringin"
            value={formData.jorong}
            onChange={(e) => setFormData({ ...formData, jorong: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Deskripsi</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '100px' }}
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
          {saving ? 'Menyimpan...' : 'Simpan Foto'}
        </button>

      </form>
    </div>
  );
}
