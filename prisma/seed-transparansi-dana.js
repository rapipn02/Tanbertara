const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const tahun = new Date().getFullYear();

  const kategoriList = [
    { tahun, kategori: 'PAN', anggaran: 500000000, realisasi: 300000000, keterangan: null, urutan: 0 },
    { tahun, kategori: 'ADD', anggaran: 800000000, realisasi: 800000000, keterangan: '3 tahap pencairan', urutan: 1 },
    { tahun, kategori: 'DDS', anggaran: 600000000, realisasi: 150000000, keterangan: '2 tahap pencairan', urutan: 2 },
    { tahun, kategori: 'Lain-lain', anggaran: 100000000, realisasi: 20000000, keterangan: null, urutan: 3 },
  ];

  const existingCount = await prisma.danaTransparansi.count();
  if (existingCount === 0) {
    await prisma.danaTransparansi.createMany({ data: kategoriList });
    console.log(`DanaTransparansi seeded (${kategoriList.length} rows, tahun ${tahun}).`);
  } else {
    console.log('DanaTransparansi already has data, skipping.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
