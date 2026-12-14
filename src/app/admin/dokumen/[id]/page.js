'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AdminDokumenForm({ params }) {
  const { id } = use(params);
  const isEdit = id !== 'new';
  const router = useRouter();

  const [formData, setFormData] = useState({
    nama: '',
    kategori: 'Peraturan Desa',
    fileUrl: '',
    format: '',
    ukuran: ''
  });

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/dokumen/${id}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            nama: data.nama || '',
            kategori: data.kategori || 'Peraturan Desa',
            fileUrl: data.fileUrl || '',
            format: data.format || '',
            ukuran: data.ukuran || ''
          });
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [id, isEdit]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: data });
      const result = await res.json();
      if (result.success) {
        setFormData({
          ...formData,
          fileUrl: result.url,
          format: file.name.split('.').pop().toUpperCase(),
          ukuran: formatFileSize(file.size),
        });
      } else {
        alert(result.error || 'Gagal mengunggah berkas');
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

    if (!formData.fileUrl) {
      alert('Unggah berkas terlebih dahulu');
      return;
    }

    setSaving(true);

    const url = isEdit ? `/api/dokumen/${id}` : '/api/dokumen';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/dokumen');
        router.refresh();
      } else {
        alert('Gagal menyimpan dokumen');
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
      <Link href="/admin/dokumen" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Batal & Kembali</Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>{isEdit ? 'Edit Dokumen' : 'Tambah Dokumen Baru'}</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nama Dokumen</label>
          <input
            type="text"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Kategori</label>
          <select
            value={formData.kategori}
            onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
          >
            <option value="Peraturan Desa">Peraturan Desa</option>
            <option value="Transparansi Keuangan">Transparansi Keuangan</option>
            <option value="Perencanaan Kerja">Perencanaan Kerja</option>
            <option value="Pelayanan Publik">Pelayanan Publik</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Berkas (PDF/Gambar)</label>
          {formData.fileUrl && (
            <div style={{ marginBottom: '1rem', fontSize: '0.875rem' }}>
              Berkas saat ini: <a href={formData.fileUrl} target="_blank" rel="noopener noreferrer">{formData.format} &middot; {formData.ukuran}</a>
            </div>
          )}
          <input type="file" accept="application/pdf,image/*" onChange={handleFileUpload} style={{ display: 'block' }} />
          {uploading && <span style={{ color: 'var(--primary-light)', fontSize: '0.875rem' }}>Mengunggah...</span>}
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
          {saving ? 'Menyimpan...' : 'Simpan Dokumen'}
        </button>

      </form>
    </div>
  );
}
