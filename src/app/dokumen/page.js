import { fetchDokumen } from '@/lib/api';
import DokumenClient from './DokumenClient';

export const metadata = {
  title: "Dokumen & Regulasi | Tanjuang Baringin Utara",
  description: "Portal publik dokumen resmi, anggaran belanja (APB), rencana kerja, dan peraturan Wali Nagari.",
};

export default async function DokumenPage() {
  const dokumenList = await fetchDokumen();

  return (
    <div className="dokumen-page">
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Transparansi</span>
          <h1>Dokumen & Regulasi</h1>
          <p>Portal publik dokumen resmi, anggaran belanja (APB), rencana kerja, dan peraturan Wali Nagari</p>
        </div>
      </header>

      <section className="section-padding" style={{ background: 'linear-gradient(to bottom, var(--bg-color) 0%, var(--bg-secondary) 100%)' }}>
        <div className="container">

          <div className="text-center" style={{ marginBottom: '48px' }}>
            <span className="section-tag">Pusat Unduhan</span>
            <h2 className="section-title">Dokumen Transparansi Publik</h2>
            <p className="section-desc">Unduh berkas PDF peraturan resmi dan transparansi anggaran belanja desa secara terbuka</p>
          </div>

          <DokumenClient dokumenList={dokumenList} />

        </div>
      </section>
    </div>
  );
}
