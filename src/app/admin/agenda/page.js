'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatTanggalIndonesia } from '@/lib/dateFormat';

export default function AdminAgendaList() {
  const [agenda, setAgenda] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgenda();
  }, []);

  const fetchAgenda = async () => {
    try {
      const res = await fetch('/api/agenda');
      const data = await res.json();
      setAgenda(data);
    } catch (err) {
      console.error('Failed to fetch agenda', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus agenda ini?')) return;

    try {
      const res = await fetch(`/api/agenda/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchAgenda();
      } else {
        alert('Gagal menghapus agenda');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Manajemen Agenda</h1>
        <Link href="/admin/agenda/new" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--accent-color)', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
          + Tambah Agenda
        </Link>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Memuat data...</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <tr>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Judul</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Tanggal</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Kategori</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151', fontSize: '0.875rem' }}>Lokasi</th>
                <th style={{ padding: '1rem', textAlign: 'right', color: '#374151', fontSize: '0.875rem' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {agenda.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: '500' }}>{item.judul}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>{formatTanggalIndonesia(item.tanggal.slice(0, 10))}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>{item.kategori}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>{item.lokasi}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <Link href={`/admin/agenda/${item.id}`} style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--primary-light)', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.875rem', marginRight: '0.5rem' }}>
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
              {agenda.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>Belum ada agenda.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
