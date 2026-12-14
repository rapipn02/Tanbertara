// Validasi nilai yang disimpan ke database lalu dirender sebagai URL di halaman
// publik (href gambar, tautan dokumen).
//
// Seluruh URL di aplikasi ini berasal dari respons /api/upload ("/uploads/...")
// atau dari data seed ("/images/..."). Tidak ada satu pun form admin yang
// menyediakan isian URL bebas. Karena itu memaksa bentuk path relatif tidak
// mengubah alur kerja apa pun, tetapi menutup jalur penyisipan tautan ke situs
// luar bila suatu saat akun admin dikuasai orang lain.

const MAX_LENGTH = 512;

/**
 * True hanya untuk path relatif terhadap situs ini.
 *
 * Menolak: "https://situs-judi.example/", "//situs-judi.example/" (protocol
 * relative), "javascript:...", "data:...", dan path yang mengandung ".." atau
 * backslash.
 */
export function isSafeAssetPath(value) {
  if (typeof value !== 'string') return false;
  if (value.length === 0 || value.length > MAX_LENGTH) return false;
  if (!value.startsWith('/')) return false;
  if (value.startsWith('//')) return false;
  if (value.includes('\\')) return false;
  if (value.includes('..')) return false;
  return true;
}

/** Seperti isSafeAssetPath, tapi nilai kosong / null dianggap sah (kolom opsional). */
export function isSafeOptionalAssetPath(value) {
  if (value === undefined || value === null || value === '') return true;
  return isSafeAssetPath(value);
}

/** Respons 400 seragam untuk URL yang ditolak. */
export const INVALID_URL_MESSAGE = 'URL berkas tidak valid. Unggah berkas melalui tombol unggah.';
