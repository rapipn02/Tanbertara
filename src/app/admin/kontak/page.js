'use client';

import { useState, useEffect } from 'react';

export default function AdminKontakInbox() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error('Failed to fetch messages', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleRead = async (id, isRead) => {
    try {
      await fetch(`/api/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: !isRead }),
      });
      fetchMessages();
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Hapus pesan ini?')) return;
    try {
      const res = await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchMessages();
      } else {
        alert('Gagal menghapus pesan');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-sans)' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>Pesan Masuk</h1>

      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'white', borderRadius: '8px' }}>Memuat data...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              padding: '1.5rem',
              borderLeft: msg.isRead ? '4px solid transparent' : '4px solid var(--accent-color)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>{msg.nama} <span style={{ fontWeight: 'normal', color: '#6b7280', fontSize: '0.875rem' }}>&lt;{msg.email}&gt;</span></div>
                  {msg.subjek && <div style={{ fontSize: '0.875rem', color: '#4b5563', marginTop: '0.25rem' }}>Subjek: {msg.subjek}</div>}
                  <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.25rem' }}>{new Date(msg.createdAt).toLocaleString('id-ID')}</div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                  <button
                    onClick={() => toggleRead(msg.id, msg.isRead)}
                    style={{ padding: '0.4rem 0.8rem', backgroundColor: msg.isRead ? '#e5e7eb' : 'var(--primary-light)', color: msg.isRead ? '#374151' : 'white', border: 'none', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer' }}>
                    {msg.isRead ? 'Tandai Belum Dibaca' : 'Tandai Dibaca'}
                  </button>
                  <button
                    onClick={() => handleDelete(msg.id)}
                    style={{ padding: '0.4rem 0.8rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer' }}>
                    Hapus
                  </button>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#374151', whiteSpace: 'pre-wrap', margin: 0 }}>{msg.pesan}</p>
            </div>
          ))}
          {messages.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280', backgroundColor: 'white', borderRadius: '8px' }}>Belum ada pesan masuk.</div>
          )}
        </div>
      )}
    </div>
  );
}
