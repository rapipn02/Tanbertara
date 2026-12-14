'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminGaleriList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error('Failed to fetch gallery', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus foto ini?')) return;

    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchItems();
      } else {
        alert('Gagal menghapus foto');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Manajemen Galeri</h1>
        <Link href="/admin/galeri/new" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--accent-color)', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
          + Tambah Foto
        </Link>
      </div>

      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'white', borderRadius: '8px' }}>Memuat data...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
          {items.map((item) => (
            <div key={item.id} style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <img src={item.url} alt={item.caption || ''} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
              <div style={{ padding: '0.75rem' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>{item.caption || '(tanpa judul)'}</div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link href={`/admin/galeri/${item.id}`} style={{ flex: 1, textAlign: 'center', padding: '0.4rem', backgroundColor: 'var(--primary-light)', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.8rem' }}>
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{ flex: 1, padding: '0.4rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer' }}>
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div style={{ gridColumn: '1 / -1', padding: '2rem', textAlign: 'center', color: '#6b7280', backgroundColor: 'white', borderRadius: '8px' }}>Belum ada foto galeri.</div>
          )}
        </div>
      )}
    </div>
  );
}
