import AgendaTimeline from '@/components/AgendaTimeline';
import { fetchAgenda } from '@/lib/api';

export const metadata = {
  title: "Agenda Kegiatan | Tanjuang Baringin Utara",
  description: "Kalender agenda kegiatan, rapat kemasyarakatan, gotong royong, dan festival budaya di Nagari Tanjuang Baringin Utara.",
};

export default async function AgendaPage() {
  const agendaList = await fetchAgenda();

  return (
    <div className="agenda-page">
      <header className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content container">
          <span className="section-tag" style={{ color: 'var(--accent-color)' }}>Agenda Desa</span>
          <h1>Agenda Kegiatan</h1>
          <p>Kalender kegiatan kemasyarakatan, pembangunan, kesehatan, dan kebudayaan Nagari Tanjuang Baringin Utara</p>
        </div>
      </header>

      <section className="section-padding" style={{
        backgroundImage: 'linear-gradient(rgba(250, 249, 245, 0.88), rgba(250, 249, 245, 0.95)), url("/images/pemandangan.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="container">
          <AgendaTimeline agenda={agendaList} />
        </div>
      </section>
    </div>
  );
}
