import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signAdminToken } from '@/lib/auth';
import { getClientIp, hit, reset } from '@/lib/ratelimit';

// Hash pembanding untuk username yang tidak ada. Tanpa ini, permintaan dengan
// username salah selesai jauh lebih cepat daripada yang usernamenya benar,
// sehingga selisih waktu respons membocorkan username mana yang terdaftar.
const DUMMY_HASH = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

const IP_LIMIT = 10;
const IP_WINDOW_MS = 10 * 60 * 1000; // 10 percobaan per 10 menit per IP

const USER_LIMIT = 5;
const USER_WINDOW_MS = 15 * 60 * 1000; // 5 kegagalan beruntun mengunci 15 menit

const TOO_MANY = 'Terlalu banyak percobaan login. Coba lagi dalam beberapa menit.';
const BAD_CREDENTIALS = 'Username atau password salah';

function tooManyResponse(retryAfterSec) {
  return NextResponse.json(
    { error: TOO_MANY },
    { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
  );
}

export async function POST(request) {
  const ip = getClientIp(request);

  // Batas per IP. Dilewati bila IP tidak terbaca, supaya kegagalan membaca
  // header tidak pernah mengunci pengguna sah.
  if (ip) {
    const ipHit = hit(`login:ip:${ip}`, IP_LIMIT, IP_WINDOW_MS);
    if (!ipHit.allowed) {
      console.warn('[LOGIN_BLOCKED]', new Date().toISOString(), ip);
      return tooManyResponse(ipHit.retryAfterSec);
    }
  }

  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Username dan password wajib diisi' }, { status: 400 });
    }

    const userKey = `login:user:${String(username).toLowerCase()}`;
    const userHit = hit(userKey, USER_LIMIT, USER_WINDOW_MS);
    if (!userHit.allowed) {
      console.warn('[LOGIN_LOCKED]', new Date().toISOString(), ip || '-', username);
      return tooManyResponse(userHit.retryAfterSec);
    }

    const user = await prisma.user.findUnique({ where: { username } });

    // Selalu jalankan bcrypt, walau usernamenya tidak ada, agar waktu responsnya
    // seragam. Pesan galatnya juga sama persis untuk kedua kasus.
    const isMatch = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);

    if (!user || !isMatch) {
      console.warn('[LOGIN_FAIL]', new Date().toISOString(), ip || '-', username);
      return NextResponse.json({ error: BAD_CREDENTIALS }, { status: 401 });
    }

    const token = await signAdminToken({ id: user.id, username: user.username, role: user.role });

    // Login berhasil — hapus hitungan supaya pemilik akun tidak terkunci karena
    // beberapa salah ketik sebelumnya.
    reset(userKey);
    if (ip) reset(`login:ip:${ip}`);

    console.warn('[LOGIN_OK]', new Date().toISOString(), ip || '-', user.username);

    const response = NextResponse.json({ success: true, message: 'Login berhasil' });
    response.cookies.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 2,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Terjadi kesalahan pada server' }, { status: 500 });
  }
}
