'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminProfilForm() {
  const [formData, setFormData] = useState({
    sejarahJudul: '',
    sejarahSubJudul: '',
    sejarahParagraf1: '',
    sejarahParagraf2: '',
    sejarahKutipan: '',
    visi: '',
    misi: [],
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/profile')
      .then(res => res.json())
      .then(data => {
        setFormData({
          sejarahJudul: data.sejarah?.judul || '',
          sejarahSubJudul: data.sejarah?.subJudul || '',
          sejarahParagraf1: data.sejarah?.paragraf1 || '',
          sejarahParagraf2: data.sejarah?.paragraf2 || '',
          sejarahKutipan: data.sejarah?.kutipan || '',
          visi: data.visi_misi?.visi || '',
          misi: data.visi_misi?.misi || [],
        });
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const updateMisi = (index, value) => {
    const misi = [...formData.misi];
    misi[index] = value;
    setFormData({ ...formData, misi });
  };

  const addMisi = () => {
    setFormData({ ...formData, misi: [...formData.misi, ''] });
  };

  const removeMisi = (index) => {
    setFormData({ ...formData, misi: formData.misi.filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, misi: formData.misi.filter(m => m.trim() !== '') }),
      });

      if (res.ok) {
        alert('Profil berhasil disimpan');
      } else {
        alert('Gagal menyimpan profil');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Memuat data...</div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Profil Nagari</h1>
        <Link href="/admin/profil/perangkat" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--accent-color)', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
          Kelola Perangkat Nagari &rarr;
        </Link>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>Sejarah Nagari</h2>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Judul</label>
          <input type="text" value={formData.sejarahJudul} onChange={(e) => setFormData({ ...formData, sejarahJudul: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Sub Judul</label>
          <input type="text" value={formData.sejarahSubJudul} onChange={(e) => setFormData({ ...formData, sejarahSubJudul: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Paragraf 1</label>
          <textarea value={formData.sejarahParagraf1} onChange={(e) => setFormData({ ...formData, sejarahParagraf1: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '100px' }} required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Paragraf 2</label>
          <textarea value={formData.sejarahParagraf2} onChange={(e) => setFormData({ ...formData, sejarahParagraf2: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '100px' }} required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Kutipan</label>
          <input type="text" value={formData.sejarahKutipan} onChange={(e) => setFormData({ ...formData, sejarahKutipan: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb' }} />
        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>Visi & Misi</h2>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Visi</label>
          <textarea value={formData.visi} onChange={(e) => setFormData({ ...formData, visi: e.target.value })}
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', minHeight: '80px' }} required />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Misi</label>
          {formData.misi.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <input type="text" value={item} onChange={(e) => updateMisi(idx, e.target.value)}
                style={{ flex: 1, padding: '0.6rem', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
              <button type="button" onClick={() => removeMisi(idx)}
                style={{ padding: '0.4rem 0.8rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Hapus</button>
            </div>
          ))}
          <button type="button" onClick={addMisi}
            style={{ padding: '0.5rem 1rem', backgroundColor: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.875rem' }}>
            + Tambah Misi
          </button>
        </div>

        <button type="submit" disabled={saving}
          style={{ padding: '1rem', backgroundColor: saving ? '#9ca3af' : 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: saving ? 'not-allowed' : 'pointer', marginTop: '1rem' }}>
          {saving ? 'Menyimpan...' : 'Simpan Profil'}
        </button>

      </form>
    </div>
  );
}
