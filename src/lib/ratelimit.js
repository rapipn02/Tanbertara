// Rate limiter sederhana berbasis memori proses.
//
// Asumsi: aplikasi berjalan sebagai SATU proses PM2 (fork mode, instances: 1).
// Kalau suatu saat dijalankan cluster (instances > 1), tiap worker punya Map
// sendiri sehingga batasnya jadi N kali lebih longgar. Batas ini tetap berguna,
// hanya tidak lagi presisi. Hitungan juga direset setiap `pm2 restart`.

const buckets = new Map();

const MAX_KEYS = 5000; // batas atas supaya penyerang yang berganti IP tidak menggelembungkan memori

/**
 * Ambil IP klien di belakang nginx.
 *
 * nginx pada vhost ini memakai `proxy_set_header X-Real-IP $remote_addr`, yang
 * menimpa nilai lama, sehingga tidak bisa dipalsukan klien. Sebaliknya
 * X-Forwarded-For dibangun dengan `proxy_add_x_forwarded_for` yang MENAMBAH di
 * belakang, jadi entri paling kiri berasal dari klien dan tidak boleh dipercaya
 * — kita pakai entri paling kanan.
 */
export function getClientIp(request) {
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded.split(',').map(s => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }

  return null;
}

function sweep(now) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
  if (buckets.size > MAX_KEYS) buckets.clear();
}

/**
 * Catat satu percobaan pada `key`.
 * Mengembalikan { allowed, remaining, retryAfterSec }.
 *
 * Sengaja fail-open: kalau `key` tidak bisa dibentuk (mis. IP tidak terbaca),
 * pemanggil harus melewati pembatasan ini daripada memblokir pengguna sah.
 */
export function hit(key, limit, windowMs) {
  const now = Date.now();
  sweep(now);

  let bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    buckets.set(key, bucket);
  }

  bucket.count += 1;
  const allowed = bucket.count <= limit;

  return {
    allowed,
    remaining: Math.max(0, limit - bucket.count),
    retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  };
}

/** Bersihkan hitungan setelah percobaan yang berhasil. */
export function reset(key) {
  buckets.delete(key);
}
