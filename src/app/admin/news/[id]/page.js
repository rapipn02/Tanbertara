'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminNewsForm({ params }) {
  const { id } = use(params);
  const isEdit = id !== 'new';
  const router = useRouter();

  const [formData, setFormData] = useState({
    judul: '',
    ringkasan: '',
    tanggal: '',
    penulis: '',
    kontenText: '',
    gambar: ''
  });
  
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/news/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            judul: data.judul || '',
            ringkasan: data.ringkasan || '',
            tanggal: data.tanggal || '',
            penulis: data.penulis || '',
            kontenText: Array.isArray(data.konten) ? data.konten.join('\n\n') : (data.konten || ''),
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
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: data,
      });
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

    const payload = {
      judul: formData.judul,
      ringkasan: formData.ringkasan,
      tanggal: formData.tanggal,
      penulis: formData.penulis,
      gambar: formData.gambar,
      konten: formData.kontenText.split('\n').filter(p => p.trim() !== '') // Convert to JSON array of paragraphs
    };

    const url = isEdit ? `/api/news/${id}` : '/api/news';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin/news');
        router.refresh();
      } else {
        alert('Gagal menyimpan berita');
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
      <Link href="/admin/news" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Batal & Kembali</Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>{isEdit ? 'Edit Berita' : 'Tambah Berita Baru'}</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Judul Berita</label>
          <input 
            type="text" 
            value={formData.judul}
            onChange={(e) => setFormData({...formData, judul: e.target.value})}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            required 
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Tanggal</label>
            <input
              type="date"
              value={formData.tanggal}
              onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Penulis</label>
            <input 
              type="text" 
              placeholder="Contoh: Admin"
              value={formData.penulis}
              onChange={(e) => setFormData({...formData, penulis: e.target.value})}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Ringkasan Singkat</label>
          <textarea 
            value={formData.ringkasan}
            onChange={(e) => setFormData({...formData, ringkasan: e.target.value})}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '80px' }}
            required 
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Foto / Gambar Banner</label>
          {formData.gambar && (
            <div style={{ marginBottom: '1rem' }}>
              <img src={formData.gambar} alt="Preview" style={{ height: '150px', borderRadius: '4px', objectFit: 'cover' }} />
            </div>
          )}
          <input 
            type="file" 
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'block' }}
          />
          {uploading && <span style={{ color: 'var(--primary-light)', fontSize: '0.875rem' }}>Mengunggah...</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Konten Berita (Pisahkan paragraf dengan Enter 2 kali)</label>
          <textarea 
            value={formData.kontenText}
            onChange={(e) => setFormData({...formData, kontenText: e.target.value})}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '300px' }}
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
          {saving ? 'Menyimpan...' : 'Simpan Berita'}
        </button>

      </form>
    </div>
  );
}
