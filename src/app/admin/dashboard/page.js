import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '2rem' }}>Dashboard Admin Nagari</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Berita</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola artikel berita nagari.</p>
          <Link href="/admin/news" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Berita &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>UMKM</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola produk UMKM lokal.</p>
          <Link href="/admin/umkm" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola UMKM &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Potensi Desa</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola data potensi desa.</p>
          <Link href="/admin/potentials" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Potensi &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Agenda</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola jadwal kegiatan nagari.</p>
          <Link href="/admin/agenda" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Agenda &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Galeri</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola foto dokumentasi nagari.</p>
          <Link href="/admin/galeri" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Galeri &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Dokumen</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola berkas transparansi publik.</p>
          <Link href="/admin/dokumen" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Dokumen &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Profil Nagari</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola sejarah, visi misi, dan perangkat nagari.</p>
          <Link href="/admin/profil" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Profil &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Data Wilayah</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola statistik kependudukan dan jorong.</p>
          <Link href="/admin/data-wilayah" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Data Wilayah &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Transparansi Dana</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Kelola data anggaran & realisasi dana nagari.</p>
          <Link href="/admin/transparansi-dana" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Kelola Transparansi &rarr;</Link>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Pesan Masuk</h2>
          <p style={{ marginBottom: '1rem', color: '#4b5563' }}>Lihat pesan dari formulir kontak warga.</p>
          <Link href="/admin/kontak" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'none' }}>Lihat Pesan &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
