const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      sejarahJudul: "Sejarah Nagari",
      sejarahSubJudul: "Dari sebuah nagari, lahir perjalanan baru menuju Tanjuang Baringin Utara.",
      sejarahParagraf1: "Nagari Tanjuang Baringin Utara resmi terbentuk melalui proses pemekaran pada tahun 2017 sebagai bagian dari perkembangan wilayah di Kecamatan Lubuk Sikaping, Kabupaten Pasaman. Perjalanan tersebut menjadi awal terbentuknya pemerintahan nagari yang mandiri, dengan semangat membangun pelayanan yang lebih dekat kepada masyarakat tanpa meninggalkan nilai adat dan budaya yang telah diwariskan sejak lama.",
      sejarahParagraf2: "Hingga kini, Tanjuang Baringin Utara terus berkembang sebagai nagari yang menjunjung tinggi kebersamaan, gotong royong, serta pelestarian budaya Minangkabau. Berbekal potensi alam yang melimpah dan masyarakat yang aktif, nagari ini melangkah menuju masa depan dengan tetap menjaga identitas serta warisan yang menjadi kebanggaan bersama.",
      sejarahKutipan: "— dari sejarah menuju masa depan",
      visi: "Mewujudkan Nagari Tanjuang Baringin Utara yang mandiri, berbudaya, sejahtera, dan transparan berbasis potensi lokal dan nilai-nilai keagamaan pada tahun 2030.",
      misi: [
        "Meningkatkan kualitas pelayanan publik melalui digitalisasi administrasi pemerintahan nagari.",
        "Mengembangkan sektor pertanian, perkebunan, dan UMKM lokal sebagai pilar ekonomi utama.",
        "Melestarikan adat, seni, dan budaya Minangkabau di kalangan generasi muda.",
        "Meningkatkan kualitas infrastruktur jalan, sanitasi, dan irigasi secara merata.",
        "Mendorong transparansi anggaran dan akuntabilitas tata kelola pemerintahan nagari."
      ],
    },
  });
  console.log('Profile singleton seeded.');

  await prisma.perangkatNagari.upsert({
    where: { id: 'wali-nagari' },
    update: {
      nama: "Yogi Pratama, S.E",
      foto: "/images/bg_yogi.png",
      sambutan: "Selamat datang di portal resmi Nagari Tanjuang Baringin Utara. Kami berkomitmen untuk terus meningkatkan pelayanan masyarakat, transparansi informasi, serta mengembangkan seluruh potensi alam dan ekonomi kreatif yang dimiliki oleh nagari kita tercinta."
    },
    create: {
      id: 'wali-nagari',
      nama: "Yogi Pratama, S.E",
      jabatan: "Wali Nagari",
      level: 1,
      foto: "/images/bg_yogi.png",
      sambutan: "Selamat datang di portal resmi Nagari Tanjuang Baringin Utara. Kami berkomitmen untuk terus meningkatkan pelayanan masyarakat, transparansi informasi, serta mengembangkan seluruh potensi alam dan ekonomi kreatif yang dimiliki oleh nagari kita tercinta.",
      urutan: 0,
    },
  });
  console.log('Wali Nagari perangkat row seeded.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
