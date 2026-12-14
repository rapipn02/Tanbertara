import { jwtVerify, SignJWT } from 'jose';
import { NextResponse } from 'next/server';

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is not set. Add it to frontend/.env before starting the server.');
}

export const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

export async function signAdminToken(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(JWT_SECRET);
}

export async function verifyAdminToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}

export function isAdminPayload(payload) {
  return Boolean(payload) && payload.role === 'ADMIN';
}

export async function requireAdmin(request) {
  const token = request.cookies.get('admin_token')?.value;
  const payload = await verifyAdminToken(token);
  // Token yang sah belum tentu milik admin. Peran ikut ditandatangani di dalam
  // token sejak awal, tapi sebelumnya tidak pernah diperiksa.
  if (!isAdminPayload(payload)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // Nilai balik sukses HARUS tetap null — 36 pemanggil memakai pola
  // `if (authError) return authError;`.
  return null;
}
