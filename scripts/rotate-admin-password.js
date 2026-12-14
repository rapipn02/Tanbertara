// Ganti password (dan opsional username) akun admin.
//
// Jalankan di server, dari folder aplikasi:
//   node --env-file=.env scripts/rotate-admin-password.js 'PASSWORD-BARU'
//   node --env-file=.env scripts/rotate-admin-password.js 'PASSWORD-BARU' username-baru
//
// Setelah selesai, bersihkan jejak perintahnya dari riwayat shell:
//   history -d $(history 1)
//
// Belum ada halaman ganti password di panel admin, jadi skrip ini satu-satunya
// cara memutar kredensial tanpa menyentuh database secara manual.

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const MIN_LENGTH = 12;
const WEAK = ['admin123', 'password', '12345678', 'admin', 'qwerty123456'];

async function main() {
  const newPassword = process.argv[2];
  const newUsername = process.argv[3];
  const currentUsername = process.env.ADMIN_USERNAME || 'admin';

  if (!newPassword) {
    throw new Error(
      "Password baru wajib diisi.\n" +
      "  node --env-file=.env scripts/rotate-admin-password.js 'PASSWORD-BARU' [username-baru]"
    );
  }
  if (newPassword.length < MIN_LENGTH) {
    throw new Error(`Password baru minimal ${MIN_LENGTH} karakter (sekarang ${newPassword.length}).`);
  }
  if (WEAK.includes(newPassword.toLowerCase())) {
    throw new Error('Password terlalu mudah ditebak.');
  }

  const user = await prisma.user.findUnique({ where: { username: currentUsername } });
  if (!user) {
    const all = await prisma.user.findMany({ select: { id: true, username: true, role: true } });
    throw new Error(
      `User "${currentUsername}" tidak ditemukan. User yang ada: ` +
      (all.map(u => u.username).join(', ') || '(tidak ada)') +
      '\nSetel ADMIN_USERNAME=<username> di depan perintah untuk menargetkan user lain.'
    );
  }

  const data = { password: await bcrypt.hash(newPassword, 12) };
  if (newUsername) data.username = newUsername;

  await prisma.user.update({ where: { id: user.id }, data });

  console.log(`✅ Password untuk "${user.username}" berhasil diganti.`);
  if (newUsername) console.log(`✅ Username diubah menjadi "${newUsername}".`);
  console.log('   Sesi login lama masih berlaku sampai 2 jam.');
  console.log('   Untuk memutus semua sesi seketika: ganti JWT_SECRET di .env lalu pm2 restart.');
}

main()
  .catch((e) => {
    console.error('❌', e.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
