'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminUMKMList() {
  const [umkmList, setUmkmList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUMKM();
  }, []);

  const fetchUMKM = async () => {
    try {
      const res = await fetch('/api/umkm');
      const data = await res.json();
      setUmkmList(data);
    } catch (err) {
      console.error('Failed to fetch umkm', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk UMKM ini?')) return;
    
    try {
      const res = await fetch(`/api/umkm/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchUMKM();
      } else {
        alert('Gagal menghapus UMKM');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <Link href="/admin/dashboard" style={{ color: '#6b7280', textDecoration: 'none', marginBottom: '0.5rem', display: 'inline-block' }}>&larr; Kembali ke Dashboard</Link>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Manajemen Produk UMKM</h1>
        </div>
        <Link href="/admin/umkm/new" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--accent-color)', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
          + Tambah UMKM
        </Link>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Memuat data...</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <tr>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Produk</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Kategori</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Pemilik / Harga</th>
                <th style={{ padding: '1rem', textAlign: 'right', color: '#374151', fontSize: '0.875rem' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {umkmList.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img src={item.gambar} alt={item.nama} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div>
                        <span style={{ fontWeight: '500', display: 'block' }}>{item.nama}</span>
                        <div style={{ marginTop: '0.25rem' }}>
                          {item.unggulan && <span style={{ backgroundColor: '#fef3c7', color: '#d97706', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', marginRight: '0.5rem' }}>★ Unggulan</span>}
                          {item.qris && <span style={{ backgroundColor: '#d1fae5', color: '#059669', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem' }}>QRIS</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>{item.kategori}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>
                    <div style={{ fontWeight: '500' }}>{item.pemilik}</div>
                    <div style={{ color: '#6b7280' }}>{item.harga}</div>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <Link href={`/admin/umkm/${item.id}`} style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--primary-light)', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.875rem', marginRight: '0.5rem' }}>
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      style={{ padding: '0.5rem 1rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.875rem', cursor: 'pointer' }}>
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {umkmList.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>Belum ada data UMKM.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
