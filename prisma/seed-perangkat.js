const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Sesuai bagan struktur organisasi Nagari Tanjuang Baringin Utara.
// level 1 Wali Nagari, 2 Sekretaris, 3 Kasi/Kaur/Kepala Jorong,
// 4 staf pelaksana, 5 petugas teknis.
const PERANGKAT = [
  { id: 'wali-nagari', nama: 'Yogi Pratama, S.E', jabatan: 'Wali Nagari', level: 1, urutan: 1, parentId: null },
  { id: 'sekretaris-nagari', nama: 'M. Ichsan E, S.Kom', jabatan: 'Sekretaris Nagari', level: 2, urutan: 2, parentId: 'wali-nagari' },

  { id: 'kasi-pemerintah', nama: 'Ad Marlina', jabatan: 'Kasi Pemerintah', level: 3, urutan: 3, parentId: 'wali-nagari' },
  { id: 'kasi-kesra', nama: 'Revolindha Sri A. S.IP', jabatan: 'Kasi Kesra & Pelayanan', level: 3, urutan: 4, parentId: 'wali-nagari' },
  { id: 'kaur-umum', nama: 'Nurhayati Putri S.Sos', jabatan: 'Kaur Umum & Perencanaan', level: 3, urutan: 5, parentId: 'sekretaris-nagari' },
  { id: 'kaur-keuangan', nama: 'Yuri Azirovi, S.Pd', jabatan: 'Kaur Keuangan', level: 3, urutan: 6, parentId: 'sekretaris-nagari' },
  { id: 'kepala-jorong-1', nama: 'Elvi Yanti Lesti Ayu', jabatan: 'Kepala Jorong I', level: 3, urutan: 7, parentId: 'wali-nagari' },
  { id: 'kepala-jorong-2', nama: 'Khamelia', jabatan: 'Kepala Jorong II', level: 3, urutan: 8, parentId: 'wali-nagari' },

  { id: 'staf-pemerintah', nama: 'Femi Rahmadani', jabatan: 'Staf Pemerintah', level: 4, urutan: 9, parentId: 'kasi-pemerintah' },
  { id: 'staf-kesra', nama: 'Fajry Hayatul Mukmin', jabatan: 'Staf Kesra & Pelayanan', level: 4, urutan: 10, parentId: 'kasi-kesra' },
  { id: 'staf-umum', nama: 'Andomi Roza Putra, S.E', jabatan: 'Staff Umum & Perencanaan', level: 4, urutan: 11, parentId: 'kaur-umum' },
  { id: 'staf-keuangan', nama: 'Clarisha Yogaswari', jabatan: 'Staff Keuangan', level: 4, urutan: 12, parentId: 'kaur-keuangan' },

  { id: 'petugas-pustaka', nama: 'Rani Pramita', jabatan: 'Petugas Pustaka', level: 5, urutan: 13, parentId: 'staf-umum' },
  { id: 'petugas-data', nama: 'Novi Endriani', jabatan: 'Petugas Data', level: 5, urutan: 14, parentId: 'staf-umum' },
  { id: 'petugas-keamanan', nama: 'Maulana Putra Yuda', jabatan: 'Petugas Keamanan', level: 5, urutan: 15, parentId: 'staf-umum' },
  { id: 'petugas-kebersihan', nama: 'Ade Marlina', jabatan: 'Petugas Kebersihan', level: 5, urutan: 16, parentId: 'staf-umum' },
];

async function main() {
  for (const orang of PERANGKAT) {
    // foto dan sambutan sengaja tidak ditimpa — keduanya diisi lewat admin panel.
    await prisma.perangkatNagari.upsert({
      where: { id: orang.id },
      update: {
        nama: orang.nama,
        jabatan: orang.jabatan,
        level: orang.level,
        urutan: orang.urutan,
        parentId: orang.parentId,
      },
      create: orang,
    });
  }
  console.log(`✅ ${PERANGKAT.length} perangkat nagari disinkronkan dengan bagan.`);

  const ids = PERANGKAT.map(p => p.id);
  const extra = await prisma.perangkatNagari.findMany({
    where: { id: { notIn: ids } },
    select: { id: true, nama: true, jabatan: true },
  });

  if (extra.length === 0) return;

  if (process.argv.includes('--prune')) {
    await prisma.perangkatNagari.deleteMany({ where: { id: { notIn: ids } } });
    console.log(`🗑️  ${extra.length} baris lama dihapus:`);
    extra.forEach(p => console.log(`     - ${p.id} (${p.nama} — ${p.jabatan})`));
  } else {
    console.log(`⚠️  ${extra.length} baris tidak ada di bagan dan dibiarkan:`);
    extra.forEach(p => console.log(`     - ${p.id} (${p.nama} — ${p.jabatan})`));
    console.log('     Jalankan ulang dengan --prune untuk menghapusnya.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
