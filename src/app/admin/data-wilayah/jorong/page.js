'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminJorongList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/jorong');
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error('Failed to fetch jorong', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus jorong ini?')) return;
    try {
      const res = await fetch(`/api/jorong/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchItems();
      } else {
        alert('Gagal menghapus jorong');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <Link href="/admin/data-wilayah" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '0.5rem', display: 'inline-block' }}>&larr; Kembali ke Data Wilayah</Link>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Manajemen Jorong</h1>
        </div>
        <Link href="/admin/data-wilayah/jorong/new" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--accent-color)', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
          + Tambah Jorong
        </Link>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Memuat data...</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <tr>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Nama</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Luasan</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'right', color: '#374151', fontSize: '0.875rem' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: '500' }}>{item.nama}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>{item.luasan}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>{item.status}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <Link href={`/admin/data-wilayah/jorong/${item.id}`} style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--primary-light)', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.875rem', marginRight: '0.5rem' }}>
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(item.id)}
                      style={{ padding: '0.5rem 1rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.875rem', cursor: 'pointer' }}>
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>Belum ada jorong.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
