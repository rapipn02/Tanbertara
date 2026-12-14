const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Create Admin User
  //
  // Password tidak lagi ditulis di dalam berkas ini. Kalau baris admin belum
  // ada, isi lewat variabel lingkungan sekali jalan, contoh:
  //   ADMIN_SEED_PASSWORD='password-panjang-dan-acak' npm run db:seed
  //
  // `update: {}` berarti seed ulang TIDAK menimpa password yang sudah diganti.
  const adminUsername = process.env.ADMIN_SEED_USERNAME || 'admin';
  const seedPassword = process.env.ADMIN_SEED_PASSWORD;

  const existingAdmin = await prisma.user.findUnique({ where: { username: adminUsername } });

  if (existingAdmin) {
    console.log(`ℹ️  User "${adminUsername}" sudah ada, password dibiarkan apa adanya.`);
  } else if (!seedPassword) {
    throw new Error(
      `User "${adminUsername}" belum ada dan ADMIN_SEED_PASSWORD tidak diisi.\n` +
      `Jalankan: ADMIN_SEED_PASSWORD='password-panjang-dan-acak' npm run db:seed`
    );
  } else if (seedPassword.length < 12) {
    throw new Error('ADMIN_SEED_PASSWORD minimal 12 karakter.');
  } else {
    await prisma.user.create({
      data: {
        username: adminUsername,
        password: await bcrypt.hash(seedPassword, 12),
        role: 'ADMIN',
      },
    });
    console.log(`✅ User admin "${adminUsername}" dibuat.`);
  }

  // Helper to read json
  const readJson = (filename) => {
    const filePath = path.join(__dirname, 'data', filename);
    if (!fs.existsSync(filePath)) {
      console.log('File not found:', filePath);
      return null;
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  };

  // 2. Seed News
  const newsData = readJson('news.json');
  if (newsData) {
    for (const item of newsData) {
      await prisma.news.upsert({
        where: { id: item.id },
        update: {},
        create: {
          id: item.id,
          judul: item.judul,
          ringkasan: item.ringkasan,
          tanggal: item.tanggal,
          gambar: item.gambar,
          penulis: item.penulis,
          konten: item.konten, // JSON
        },
      });
    }
    console.log('✅ News seeded');
  }

  // 3. Seed Potentials
  const potentialsData = readJson('potential.json');
  if (potentialsData) {
    for (const item of potentialsData) {
      await prisma.potential.upsert({
        where: { id: item.id },
        update: {},
        create: {
          id: item.id,
          kategori: item.kategori,
          judul: item.judul,
          deskripsi: item.deskripsi,
          gambar: item.gambar,
        },
      });
    }
    console.log('✅ Potentials seeded');
  }

  // 4. Seed UMKM
  const umkmData = readJson('umkm.json');
  if (umkmData) {
    for (const item of umkmData) {
      await prisma.umkm.upsert({
        where: { id: item.id },
        update: {},
        create: {
          id: item.id,
          nama: item.nama,
          kategori: item.kategori,
          pemilik: item.pemilik,
          kontak: item.kontak,
          harga: item.harga,
          gambar: item.gambar,
          deskripsi: item.deskripsi,
          unggulan: item.unggulan || false,
          qris: item.qris || false,
        },
      });
    }
    console.log('✅ UMKM seeded');
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
