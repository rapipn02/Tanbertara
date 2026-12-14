const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.villageStats.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      totalPenduduk: 3420,
      totalKK: 980,
      pendudukLaki: 1740,
      pendudukPerempuan: 1680,
      luasWilayah: "12.4 km²",
      batasUtara: "Tj. Baringin",
      batasSelatan: "Nagari Pauah",
      batasBarat: "Lubuk Sikaping",
      batasTimur: "Nagari Sundata",
    },
  });
  console.log('VillageStats seeded.');

  const breakdowns = [
    { kelompok: 'pendidikan', nama: 'Tidak Sekolah', jumlah: 450, urutan: 0 },
    { kelompok: 'pendidikan', nama: 'SD', jumlah: 1200, urutan: 1 },
    { kelompok: 'pendidikan', nama: 'SMP', jumlah: 820, urutan: 2 },
    { kelompok: 'pendidikan', nama: 'SMA', jumlah: 750, urutan: 3 },
    { kelompok: 'pendidikan', nama: 'Sarjana', jumlah: 200, urutan: 4 },
    { kelompok: 'pekerjaan', nama: 'Petani / Pekebun', jumlah: 1650, urutan: 0 },
    { kelompok: 'pekerjaan', nama: 'Pedagang / Swasta', jumlah: 680, urutan: 1 },
    { kelompok: 'pekerjaan', nama: 'PNS / TNI / Polri', jumlah: 140, urutan: 2 },
    { kelompok: 'pekerjaan', nama: 'Wiraswasta / Buruh', jumlah: 410, urutan: 3 },
    { kelompok: 'pekerjaan', nama: 'Belum/Tidak Bekerja', jumlah: 540, urutan: 4 },
    { kelompok: 'agama', nama: 'Islam', jumlah: 3420, urutan: 0 },
    { kelompok: 'agama', nama: 'Lainnya', jumlah: 0, urutan: 1 },
  ];

  const existingCount = await prisma.statBreakdown.count();
  if (existingCount === 0) {
    await prisma.statBreakdown.createMany({ data: breakdowns });
    console.log(`StatBreakdown seeded (${breakdowns.length} rows).`);
  } else {
    console.log('StatBreakdown already has data, skipping.');
  }

  const jorongList = [
    { id: 'tanjuang-baringin', nama: "Jorong Tanjuang Baringin", deskripsi: "Pusat adat dan kebudayaan tertua dengan pemukiman padat warga yang ramah.", luasan: "4.2 km²", luasArea: 4.2, status: "Padat Penduduk", urutan: 0 },
    { id: 'baringin-utara', nama: "Jorong Baringin Utara", deskripsi: "Pusat administrasi pemerintahan nagari, pelayanan publik, dan sekolah.", luasan: "3.5 km²", luasArea: 3.5, status: "Pusat Layanan", urutan: 1 },
    { id: 'rimbo-layang', nama: "Jorong Rimbo Layang", deskripsi: "Kawasan agrikultur subur yang menghasilkan padi, sayur-sayuran, dan karet.", luasan: "4.7 km²", luasArea: 4.7, status: "Zona Pertanian", urutan: 2 },
  ];

  for (const jorong of jorongList) {
    await prisma.jorong.upsert({ where: { id: jorong.id }, update: {}, create: jorong });
  }
  console.log('Jorong seeded.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
