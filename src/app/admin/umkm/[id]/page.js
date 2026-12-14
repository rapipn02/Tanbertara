'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminUMKMForm({ params }) {
  const { id } = use(params);
  const isEdit = id !== 'new';
  const router = useRouter();

  const [formData, setFormData] = useState({
    nama: '',
    kategori: '',
    pemilik: '',
    kontak: '',
    harga: '',
    deskripsi: '',
    gambar: '',
    unggulan: false,
    qris: false
  });
  
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/umkm/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            nama: data.nama || '',
            kategori: data.kategori || '',
            pemilik: data.pemilik || '',
            kontak: data.kontak || '',
            harga: data.harga || '',
            deskripsi: data.deskripsi || '',
            gambar: data.gambar || '',
            unggulan: data.unggulan || false,
            qris: data.qris || false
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

    const url = isEdit ? `/api/umkm/${id}` : '/api/umkm';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/umkm');
        router.refresh();
      } else {
        alert('Gagal menyimpan UMKM');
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
      <Link href="/admin/umkm" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Batal & Kembali</Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>{isEdit ? 'Edit Produk UMKM' : 'Tambah Produk UMKM'}</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nama Produk / Usaha</label>
          <input 
            type="text" 
            value={formData.nama}
            onChange={(e) => setFormData({...formData, nama: e.target.value})}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            required 
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Kategori</label>
            <select 
              value={formData.kategori}
              onChange={(e) => setFormData({...formData, kategori: e.target.value})}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              required
            >
              <option value="">Pilih Kategori</option>
              <option value="Kuliner">Kuliner</option>
              <option value="Kerajinan">Kerajinan</option>
              <option value="Jasa">Jasa</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Harga</label>
            <input 
              type="text" 
              placeholder="Contoh: Rp 25.000 / porsi"
              value={formData.harga}
              onChange={(e) => setFormData({...formData, harga: e.target.value})}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nama Pemilik</label>
            <input 
              type="text" 
              value={formData.pemilik}
              onChange={(e) => setFormData({...formData, pemilik: e.target.value})}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              required 
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Kontak / WhatsApp</label>
            <input 
              type="text" 
              value={formData.kontak}
              onChange={(e) => setFormData({...formData, kontak: e.target.value})}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              required 
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '2rem', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '4px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={formData.unggulan}
              onChange={(e) => setFormData({...formData, unggulan: e.target.checked})}
            />
            Produk Unggulan (Tampil di Home)
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={formData.qris}
              onChange={(e) => setFormData({...formData, qris: e.target.checked})}
            />
            Menerima Pembayaran QRIS
          </label>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Foto Produk</label>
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
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Deskripsi Produk</label>
          <textarea 
            value={formData.deskripsi}
            onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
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
          {saving ? 'Menyimpan...' : 'Simpan Produk UMKM'}
        </button>

      </form>
    </div>
  );
}
