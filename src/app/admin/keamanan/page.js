'use client';

import { useCallback, useEffect, useState } from 'react';

const CARD = {
  background: '#ffffff',
  border: '1px solid #e5e7eb',
  borderRadius: '8px',
  padding: '1.25rem',
  marginBottom: '1.25rem',
};

const TH = { textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e5e7eb', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6b7280' };
const TD = { padding: '0.5rem', borderBottom: '1px solid #f3f4f6', fontSize: '0.875rem', verticalAlign: 'top' };

function Status({ ok, judulAman, judulBahaya }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '0.2rem 0.6rem',
      borderRadius: '999px',
      fontSize: '0.75rem',
      fontWeight: 600,
      backgroundColor: ok ? '#dcfce7' : '#fee2e2',
      color: ok ? '#166534' : '#991b1b',
    }}>
      {ok ? judulAman : judulBahaya}
    </span>
  );
}

export default function KeamananPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const periksa = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/security-check');
      if (!res.ok) throw new Error('Gagal menjalankan pemeriksaan.');
      setData(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { periksa(); }, [periksa]);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0d2e22' }}>Pemeriksaan Keamanan</h1>
          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Mendeteksi tanda penyisipan konten judi. Buka halaman ini setiap minggu.
          </p>
        </div>
        <button
          onClick={periksa}
          disabled={loading}
          style={{
            padding: '0.6rem 1.2rem', border: 'none', borderRadius: '6px',
            backgroundColor: '#0d2e22', color: '#fff', fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? 'Memeriksa...' : 'Periksa Ulang'}
        </button>
      </div>

      {error && (
        <div style={{ ...CARD, backgroundColor: '#fee2e2', borderColor: '#ef4444', color: '#991b1b' }}>{error}</div>
      )}

      {data && (
        <>
          <div style={{ ...CARD, backgroundColor: data.aman ? '#f0fdf4' : '#fef2f2', borderColor: data.aman ? '#86efac' : '#fca5a5' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: data.aman ? '#166534' : '#991b1b' }}>
              {data.aman ? 'Tidak ditemukan tanda penyisipan.' : 'Ada temuan yang perlu diperiksa.'}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.35rem' }}>
              Diperiksa {new Date(data.diperiksaPada).toLocaleString('id-ID')}
            </div>
          </div>

          <div style={CARD}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h2 style={{ fontWeight: 700, color: '#0d2e22' }}>1. Tautan keluar situs</h2>
              <Status ok={data.urlKeluarSitus.length === 0} judulAman="Bersih" judulBahaya={`${data.urlKeluarSitus.length} temuan`} />
            </div>
            <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.75rem' }}>
              Semua gambar dan berkas seharusnya tersimpan di server ini. Alamat yang menunjuk ke situs lain berarti ada yang menyisipkan tautan.
            </p>
            {data.urlKeluarSitus.length > 0 && (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr><th style={TH}>Tabel</th><th style={TH}>Kolom</th><th style={TH}>ID</th><th style={TH}>Nilai</th></tr></thead>
                <tbody>
                  {data.urlKeluarSitus.map((r, i) => (
                    <tr key={i}>
                      <td style={TD}>{r.tabel}</td><td style={TD}>{r.kolom}</td>
                      <td style={TD}>{r.id}</td>
                      <td style={{ ...TD, wordBreak: 'break-all', color: '#991b1b' }}>{r.nilai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={CARD}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h2 style={{ fontWeight: 700, color: '#0d2e22' }}>2. Kata kunci judi di konten</h2>
              <Status ok={data.kataKunciJudol.length === 0} judulAman="Bersih" judulBahaya={`${data.kataKunciJudol.length} temuan`} />
            </div>
            <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.75rem' }}>
              Memindai judul dan isi yang terbaca mesin pencari. Situs nagari tidak punya alasan memuat kata-kata ini.
            </p>
            {data.kataKunciJudol.length > 0 && (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr><th style={TH}>Tabel</th><th style={TH}>Kolom</th><th style={TH}>ID</th><th style={TH}>Kata</th></tr></thead>
                <tbody>
                  {data.kataKunciJudol.map((r, i) => (
                    <tr key={i}>
                      <td style={TD}>{r.tabel}</td><td style={TD}>{r.kolom}</td>
                      <td style={TD}>{r.id}</td>
                      <td style={{ ...TD, color: '#991b1b', fontWeight: 600 }}>{r.kata}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={CARD}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h2 style={{ fontWeight: 700, color: '#0d2e22' }}>3. Berkas tak terpakai di folder unggahan</h2>
              <Status ok={data.berkasYatim.length === 0} judulAman="Tidak ada" judulBahaya={`${data.berkasYatim.length} berkas`} />
            </div>
            <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.75rem' }}>
              Berkas yang tidak dirujuk data mana pun. Sebagian wajar, yaitu sisa data yang sudah dihapus. Curigai yang tanggalnya baru padahal kamu tidak mengunggah apa pun.
            </p>
            {data.berkasYatim.length > 0 && (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr><th style={TH}>Nama berkas</th><th style={TH}>Ukuran</th><th style={TH}>Terakhir diubah</th></tr></thead>
                <tbody>
                  {data.berkasYatim.map((f) => (
                    <tr key={f.nama}>
                      <td style={{ ...TD, wordBreak: 'break-all' }}>{f.nama}</td>
                      <td style={TD}>{f.ukuranKb} KB</td>
                      <td style={TD}>{new Date(f.diubah).toLocaleString('id-ID')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {data.galat.length > 0 && (
            <div style={{ ...CARD, backgroundColor: '#fffbeb', borderColor: '#fcd34d' }}>
              <h2 style={{ fontWeight: 700, color: '#92400e', marginBottom: '0.5rem' }}>Bagian yang gagal diperiksa</h2>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.875rem', color: '#92400e' }}>
                {data.galat.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </div>
          )}

          <div style={{ ...CARD, backgroundColor: '#f9fafb' }}>
            <h2 style={{ fontWeight: 700, color: '#0d2e22', marginBottom: '0.5rem' }}>Pemeriksaan manual di Google</h2>
            <p style={{ fontSize: '0.875rem', color: '#374151', marginBottom: '0.5rem' }}>
              Halaman ini hanya melihat isi database dan folder unggahan. Untuk memastikan tidak ada halaman asing yang terlanjur terindeks, cari ini di Google sebulan sekali:
            </p>
            <code style={{ display: 'block', padding: '0.75rem', backgroundColor: '#0d2e22', color: '#e5e7eb', borderRadius: '6px', fontSize: '0.8rem', wordBreak: 'break-all' }}>
              site:tanbertara.id (slot OR gacor OR maxwin OR togel OR judi OR toto)
            </code>
            <p style={{ fontSize: '0.875rem', color: '#374151', marginTop: '0.5rem' }}>
              Ada hasil yang keluar berarti situs sudah disusupi. Daftarkan juga domain ini di Google Search Console agar Google mengirim peringatan lewat email.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
