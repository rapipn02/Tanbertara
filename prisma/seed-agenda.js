const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const agendas = [
    {
      id: 1,
      judul: "Festival Budaya Minangkabau",
      kategori: "Budaya",
      tanggal: new Date(new Date().setDate(new Date().getDate() + 5)),
      waktu: "09:00 - 15:00 WIB",
      lokasi: "Balai Nagari Tanjuang Baringin Utara",
      deskripsi: "Saksikan pertunjukan kesenian daerah seperti randai, tari piring, dan festival pantun antar jorong. Acara ini terbuka untuk umum dan bertujuan melestarikan warisan leluhur.",
      gambar: "/images/budaya1.jpg"
    },
    {
      id: 2,
      judul: "Gotong Royong Massal & Pembersihan Sungai",
      kategori: "Kegiatan Sosial",
      tanggal: new Date(new Date().setDate(new Date().getDate() + 10)),
      waktu: "07:30 - Selesai",
      lokasi: "Sepanjang Aliran Sungai Jorong",
      deskripsi: "Agenda rutin gotong royong seluruh warga untuk membersihkan saluran air dan pinggiran sungai guna mencegah banjir di musim hujan.",
      gambar: "/images/pemandangan.jpg"
    },
    {
      id: 3,
      judul: "Bazar UMKM & Kuliner Tradisional",
      kategori: "Ekonomi",
      tanggal: new Date(new Date().setDate(new Date().getDate() + 14)),
      waktu: "08:00 - 16:00 WIB",
      lokasi: "Lapangan Utama Nagari",
      deskripsi: "Temukan berbagai produk unggulan dari pelaku UMKM nagari, mulai dari kerajinan tangan hingga masakan khas Minang dengan harga spesial.",
      gambar: "/images/makan1.jpg"
    },
    {
      id: 4,
      judul: "Rapat Musyawarah Perencanaan Pembangunan (Musrenbang)",
      kategori: "Pemerintahan",
      tanggal: new Date(new Date().setDate(new Date().getDate() + 20)),
      waktu: "19:30 - Selesai",
      lokasi: "Kantor Wali Nagari",
      deskripsi: "Pembahasan rancangan pembangunan infrastruktur dan pemberdayaan masyarakat tahun anggaran mendatang. Diharapkan partisipasi tokoh masyarakat dan pemuda.",
      gambar: "/images/rumah_gadang.png"
    }
  ];

  console.log('Seeding Agenda...');
  for (const item of agendas) {
    await prisma.agenda.upsert({
      where: { id: item.id },
      update: {
        judul: item.judul,
        kategori: item.kategori,
        tanggal: item.tanggal,
        waktu: item.waktu,
        lokasi: item.lokasi,
        deskripsi: item.deskripsi,
        gambar: item.gambar,
      },
      create: item,
    });
  }
  console.log('✅ Agenda seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
