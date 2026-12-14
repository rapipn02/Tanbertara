/** @type {import('next').NextConfig} */
const nextConfig = {
  // Jangan umumkan framework yang dipakai; ini yang dibaca pemindai otomatis
  // untuk mencocokkan eksploit versi tertentu.
  poweredByHeader: false,

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Jangan menebak tipe berkas dari isinya. Berpasangan dengan daftar
          // MIME di /api/upload: berkas yang disimpan sebagai .png akan selalu
          // diperlakukan sebagai gambar, tidak pernah dieksekusi sebagai HTML.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Cegah situs ini disematkan di halaman orang lain (clickjacking).
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
      {
        // Halaman admin tidak boleh masuk indeks mesin pencari.
        source: '/admin/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        // Berkas unggahan tidak boleh diindeks.
        //
        // Cara paling umum situs pemerintahan disusupi judol adalah lewat
        // berkas PDF berisi kata kunci judi yang diunggah lalu dibiarkan
        // terindeks Google. Halaman /dokumen tetap muncul di pencarian dan
        // tetap menautkan berkasnya — hanya berkasnya sendiri yang tidak
        // pernah jadi hasil pencarian.
        source: '/uploads/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
