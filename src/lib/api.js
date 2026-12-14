const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000/api';

// Fallback Mock Data in case Backend is offline
const fallbackProfile = {
  sejarah: {
    judul: "Sejarah Nagari",
    subJudul: "Dari sebuah nagari, lahir perjalanan baru menuju Tanjuang Baringin Utara.",
    paragraf1: "Nagari Tanjuang Baringin Utara resmi terbentuk melalui proses pemekaran pada tahun 2017 sebagai bagian dari perkembangan wilayah di Kecamatan Lubuk Sikaping, Kabupaten Pasaman. Perjalanan tersebut menjadi awal terbentuknya pemerintahan nagari yang mandiri, dengan semangat membangun pelayanan yang lebih dekat kepada masyarakat tanpa meninggalkan nilai adat dan budaya yang telah diwariskan sejak lama.",
    paragraf2: "Hingga kini, Tanjuang Baringin Utara terus berkembang sebagai nagari yang menjunjung tinggi kebersamaan, gotong royong, serta pelestarian budaya Minangkabau. Berbekal potensi alam yang melimpah dan masyarakat yang aktif, nagari ini melangkah menuju masa depan dengan tetap menjaga identitas serta warisan yang menjadi kebanggaan bersama.",
    kutipan: "— dari sejarah menuju masa depan"
  },
  visi_misi: {
    visi: "Mewujudkan Nagari Tanjuang Baringin utara Yang transparan berbasis partisipatif dan digitalisasi",
    misi: [
      "Memberikan pelayanan terhadap masyarakat dengan moto 5S (Senyum, Sapa, Salam, Sopan, dan Santun), menempatkan perangkat nagari berdasarkan kompetensi, integritas, kapasitas, kredibilitas, dan loyalitas, serta menjalankan pemerintahan yang bersih, jujur, dan transparan.",
      "Menciptakan pemerintahan nagari yang cepat tanggap dan responsif terhadap pengaduan masyarakat yang berkeadilan.",
      "Meningkatkan kesejahteraan masyarakat melalui penguatan kapasitas sumber daya manusia melalui program pemberdayaan masyarakat.",
      "Meningkatkan pembangunan sarana dan prasarana yang merata guna mendukung kelancaran perekonomian masyarakat dari berbagai potensi sumber daya untuk kesejahteraan masyarakat.",
      "Berkolaborasi dengan semua stakeholder atau unsur kelembagaan nagari guna mewujudkan pembangunan nagari yang merata, partisipatif, dan berkelanjutan menuju nagari yang mandiri dan berprestasi.",
      "Membuka ruas akses penerapan teknologi tepat guna untuk mewujudkan pemerintahan yang baik (good governance), transparan, dan akuntabel sesuai dengan perundang-undangan."
    ]
  },
  perangkat_nagari: [
    {
      "id": "wali-nagari",
      "nama": "Yogi Pratama, S.E",
      "jabatan": "Wali Nagari",
      "foto": "/images/bg_yogi.png",
      "sambutan": "Selamat datang di portal resmi Nagari Tanjuang Baringin Utara. Kami berkomitmen untuk terus meningkatkan pelayanan masyarakat, transparansi informasi, serta mengembangkan seluruh potensi alam dan ekonomi kreatif yang dimiliki oleh nagari kita tercinta."
    }
  ]
};

const fallbackNews = [
  {
    "id": "sanggar-tari-tampil-meriah",
    "judul": "Sanggar tari nagari tampil meriah pada kegiatan budaya dan penyambutan tamu.",
    "ringkasan": "Penampilan tari tradisional oleh pemuda dan pelajar Nagari Tanjuang Baringin Utara mendapat antusiasme warga serta menjadi upaya pelestarian budaya Minangkabau di tengah generasi muda.",
    "tanggal": "27 Januari 2026",
    "gambar": "/images/budaya1.jpg",
    "penulis": "Admin Nagari",
    "konten": [
      "Tanjuang Baringin Utara, Pasaman — Suasana meriah sangat terasa di Nagari Tanjuang Baringin Utara saat kelompok seni tradisional dari Sanggar Tari Nagari menampilkan pertunjukan tari adat Minangkabau dalam rangka kegiatan budaya nagari dan penyambutan tamu penting, Minggu kemarin.",
      "Penampilan yang dibawakan oleh gabungan pemuda dan pelajar lokal ini berhasil menarik perhatian ratusan warga yang hadir dan menjadi salah satu daya tarik utama acara. Dengan gerakan yang dinamis, kostum tradisional bernuansa merah-emas yang indah, serta alunan musik pengiring yang selaras, para penari memukau seluruh hadirin."
    ]
  },
  {
    "id": "kerajinan-tenun-lokal-unggul",
    "judul": "Kerajinan Tenun Tarik Perhatian Pengunjung",
    "ringkasan": "Kain tenun hasil karya perajin lokal menjadi salah satu produk unggulan yang mencerminkan kekayaan budaya dan kreativitas masyarakat.",
    "tanggal": "28 Januari 2026",
    "gambar": "/images/budaya2.jpg",
    "penulis": "Staf Ekraf",
    "konten": [
      "Produk kain tenun tradisional khas Tanjuang Baringin Utara kian dikenal luas dan berhasil menarik perhatian para kolektor dan wisatawan yang berkunjung ke stan pameran Usaha Mikro Kecil Menengah (UMKM) Nagari."
    ]
  },
  {
    "id": "talempong-hidupkan-tradisi",
    "judul": "Talempong Hidupkan Tradisi Budaya Minangkabau",
    "ringkasan": "Alunan musik Talempong mengiringi berbagai kegiatan adat dan budaya sebagai bentuk pelestarian warisan Minangkabau yang terus dijaga oleh masyarakat Nagari Tanjuang Baringin Utara.",
    "tanggal": "29 Januari 2026",
    "gambar": "/images/budaya3.jpg",
    "penulis": "Kaur Pembangunan",
    "konten": [
      "Alunan musik tradisional Talempong kembali menggema di berbagai perayaan adat dan kemasyarakatan di Nagari Tanjuang Baringin Utara, menandakan hidupnya kecintaan masyarakat terhadap warisan leluhur Minangkabau."
    ]
  }
];

const fallbackPotentials = [
  {
    "id": "potensi-budaya",
    "kategori": "Budaya",
    "judul": "Kesenian Tradisional Minangkabau",
    "deskripsi": "Pelestarian kesenian tari, musik talempong, dan silat tradisional Minangkabau yang aktif dipelajari oleh generasi muda.",
    "gambar": "/images/budaya1.jpg"
  },
  {
    "id": "potensi-tenun",
    "kategori": "Budaya",
    "judul": "Kerajinan Tenun Tradisional",
    "deskripsi": "Kain tenun lokal yang dibuat dengan keahlian turun-temurun, mencerminkan identitas kebudayaan Pasaman.",
    "gambar": "/images/budaya2.jpg"
  },
  {
    "id": "potensi-pertanian",
    "kategori": "Pertanian",
    "judul": "Persawahan dan Agrowisata",
    "deskripsi": "Lahan persawahan hijau subur membentang di bawah kaki gunung, menghasilkan padi berkualitas tinggi serta potensi agrowisata alam.",
    "gambar": "/images/pemandangan.jpg"
  },
  {
    "id": "potensi-talempong",
    "kategori": "Budaya",
    "judul": "Seni Musik Talempong",
    "deskripsi": "Kesenian perkusi tradisional logam kuningan yang mengiringi setiap upacara adat dan penyambutan di Nagari.",
    "gambar": "/images/budaya3.jpg"
  }
];

const fallbackUMKM = [
  {
    "id": "rendang-baringin",
    "nama": "Rendang Daging Baringin",
    "kategori": "Kuliner",
    "pemilik": "Ibu Hajah Rosma",
    "kontak": "0812-3456-7890",
    "harga": "Rp 150.000 / kg",
    "gambar": "/images/makan1.jpg",
    "deskripsi": "Rendang sapi tradisional Minangkabau asli yang dimasak lambat di atas tungku kayu selama 8 jam dengan bumbu rempah pilihan khas Tanjuang Baringin. Menghasilkan cita rasa gurih, hitam pekat, dan daging yang sangat empuk.",
    "unggulan": true,
    "qris": true
  },
  {
    "id": "sate-padang-minang",
    "nama": "Sate Padang Sinar Minang",
    "kategori": "Kuliner",
    "pemilik": "Pak Buyung",
    "kontak": "0813-9876-5432",
    "harga": "Rp 25.000 / porsi",
    "gambar": "/images/makan2.jpg",
    "deskripsi": "Sate Padang dengan kuah kental kuning keemasan yang pedas gurih kaya rempah, disajikan bersama potongan ketupat hangat dan daging sapi bakar yang empuk.",
    "unggulan": false,
    "qris": true
  },
  {
    "id": "kerajinan-anyaman-bambu",
    "nama": "Kerajinan Anyaman Bambu Lestari",
    "kategori": "Kerajinan",
    "pemilik": "Pak Rahmat",
    "kontak": "0852-1122-3344",
    "harga": "Mulai Rp 15.000",
    "gambar": "/images/makan3.jpg",
    "deskripsi": "Berbagai produk perlengkapan rumah tangga seperti wadah nasi, tampah, dan keranjang belanja yang dianyam secara manual menggunakan bambu tali berkualitas tinggi.",
    "unggulan": false,
    "qris": true
  },
  {
    "id": "kopi-bubuk-baringin",
    "nama": "Kopi Robusta Asli Baringin",
    "kategori": "Minuman",
    "pemilik": "Pak Tono",
    "kontak": "0811-2233-4455",
    "harga": "Rp 35.000 / bungkus",
    "gambar": "/images/makan1.jpg",
    "deskripsi": "Kopi bubuk robusta hasil panen petani lokal yang disangrai dengan kayu bakar, menghasilkan aroma khas dan cita rasa kopi tradisional yang kuat.",
    "unggulan": true,
    "qris": false
  },
  {
    "id": "keripik-sanjai-balado",
    "nama": "Keripik Sanjai Balado Ummi",
    "kategori": "Camilan",
    "pemilik": "Ibu Sari",
    "kontak": "0822-3344-5566",
    "harga": "Rp 20.000 / bungkus",
    "gambar": "/images/makan2.jpg",
    "deskripsi": "Keripik singkong renyah dengan baluran bumbu balado pedas manis yang melimpah. Sangat cocok dijadikan oleh-oleh khas Pasaman.",
    "unggulan": false,
    "qris": true
  },
  {
    "id": "madu-hutan-pasaman",
    "nama": "Madu Hutan Asli Pasaman",
    "kategori": "Kesehatan",
    "pemilik": "Pak Heri",
    "kontak": "0853-4455-6677",
    "harga": "Rp 80.000 / botol",
    "gambar": "/images/makan3.jpg",
    "deskripsi": "Madu murni yang dipanen langsung dari lebah liar di hutan perbukitan Pasaman. Diperas tanpa campuran untuk menjaga khasiat dan nutrisi alami.",
    "unggulan": true,
    "qris": true
  }
];

export async function fetchProfile() {
  try {
    const res = await fetch(`${API_BASE_URL}/profile`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback profile data:', err.message);
    return fallbackProfile;
  }
}

export async function fetchNews() {
  try {
    const res = await fetch(`${API_BASE_URL}/news`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback news data:', err.message);
    return fallbackNews;
  }
}

export async function fetchNewsById(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/news/${id}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn(`[API] Using fallback news for ${id}:`, err.message);
    const item = fallbackNews.find(n => n.id === id);
    if (!item) throw new Error('News not found');
    return item;
  }
}

export async function fetchPotentials() {
  try {
    const res = await fetch(`${API_BASE_URL}/potentials`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback potentials data:', err.message);
    return fallbackPotentials;
  }
}

export async function fetchUMKM() {
  try {
    const res = await fetch(`${API_BASE_URL}/umkm`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback UMKM data:', err.message);
    return fallbackUMKM;
  }
}

const fallbackAgenda = [
  {
    "id": "musyawarah-nagari-2026",
    "judul": "Musyawarah Nagari Rencana Pembangunan 2026",
    "tanggal": "2026-08-15",
    "hari": "Jum",
    "tglAngka": "15",
    "bulan": "AGS",
    "lokasi": "Balai Adat Nagari Tanjuang Baringin Utara",
    "deskripsi": "Musyawarah perencanaan pembangunan nagari untuk menyusun prioritas program kerja tahun anggaran 2027.",
    "gambar": "/images/budaya1.jpg"
  },
  {
    "id": "festival-kuliner-lokal",
    "judul": "Festival Kuliner & Produk UMKM Lokal",
    "tanggal": "2026-08-22",
    "hari": "Sab",
    "tglAngka": "22",
    "bulan": "AGS",
    "lokasi": "Lapangan Nagari Tanjuang Baringin Utara",
    "deskripsi": "Pameran dan bazaar produk kuliner serta kerajinan UMKM unggulan dari seluruh jorong di nagari.",
    "gambar": "/images/makan1.jpg"
  },
  {
    "id": "pelatihan-digital-umkm",
    "judul": "Pelatihan Digitalisasi UMKM & QRIS",
    "tanggal": "2026-09-05",
    "hari": "Jum",
    "tglAngka": "5",
    "bulan": "SEP",
    "lokasi": "Kantor Wali Nagari",
    "deskripsi": "Workshop pemanfaatan teknologi digital dan pembayaran QRIS untuk pelaku UMKM di nagari.",
    "gambar": "/images/budaya2.jpg"
  },
  {
    "id": "gotong-royong-irigasi",
    "judul": "Gotong Royong Perbaikan Irigasi Sawah",
    "tanggal": "2026-09-12",
    "hari": "Sab",
    "tglAngka": "12",
    "bulan": "SEP",
    "lokasi": "Jorong Koto Tuo",
    "deskripsi": "Kegiatan gotong royong masyarakat untuk membersihkan dan memperbaiki saluran irigasi persawahan.",
    "gambar": "/images/pemandangan.jpg"
  }
];

export async function fetchAgenda() {
  try {
    const res = await fetch(`${API_BASE_URL}/agenda`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback agenda data:', err.message);
    return fallbackAgenda;
  }
}

const fallbackGallery = [
  { id: 1, url: "/images/pemandangan.jpg", caption: "Persawahan Subur di Kaki Gunung Nagari", jorong: "Jorong Rimbo Layang", description: "Hamparan sawah hijau yang membentang luas menjadi sumber mata pencaharian utama warga sekaligus menyajikan pemandangan alam yang memukau." },
  { id: 2, url: "/images/budaya1.jpg", caption: "Aktivitas Penenun Kain Tradisional", jorong: "Jorong Tanjuang Baringin", description: "Keterampilan menenun kain tradisional dengan motif khas Pasaman yang terus diwariskan turun-temurun oleh kaum perempuan nagari." },
  { id: 3, url: "/images/budaya2.jpg", caption: "Pertunjukan Tari Adat Sanggar Nagari", jorong: "Jorong Baringin Utara", description: "Penampilan memukau tari piring dan kesenian tradisional lainnya oleh pemuda-pemudi sanggar dalam rangka melestarikan budaya Minangkabau." },
  { id: 4, url: "/images/makan1.jpg", caption: "Sajian Sate Tradisional Khas", jorong: "Jorong Tanjuang Baringin", description: "Kelezatan sate tradisional dengan kuah bumbu kacang yang gurih, diproduksi langsung oleh pelaku UMKM kuliner lokal." },
  { id: 5, url: "/images/makan3.jpg", caption: "Hidangan Nasi Kapau & Aneka Gulai", jorong: "Jorong Rimbo Layang", description: "Ragam pilihan lauk pauk tradisional khas Minang yang kaya akan rempah pilihan, disajikan segar setiap hari." },
  { id: 6, url: "/images/makan2.jpg", caption: "Rendang Daging Sapi Premium UMKM", jorong: "Jorong Baringin Utara", description: "Produk rendang kemasan berkualitas tinggi hasil olahan UMKM nagari yang siap dipasarkan secara luas ke berbagai daerah." },
];

export async function fetchGallery() {
  try {
    const res = await fetch(`${API_BASE_URL}/gallery`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback gallery data:', err.message);
    return fallbackGallery;
  }
}

const fallbackDokumen = [
  { id: 1, nama: "Peraturan Nagari No. 3 Tahun 2025 tentang Ketertiban Umum", kategori: "Peraturan Desa", fileUrl: "#", format: "PDF", ukuran: "1.2 MB", tanggal: "2025-12-12" },
  { id: 2, nama: "Laporan Realisasi Anggaran Pendapatan & Belanja (APB) Nagari 2025", kategori: "Transparansi Keuangan", fileUrl: "#", format: "PDF", ukuran: "2.4 MB", tanggal: "2026-01-05" },
  { id: 3, nama: "Rencana Kerja Pemerintah (RKP) Nagari Tanjuang Baringin Utara Tahun 2026", kategori: "Perencanaan Kerja", fileUrl: "#", format: "PDF", ukuran: "3.8 MB", tanggal: "2026-01-18" },
];

export async function fetchDokumen() {
  try {
    const res = await fetch(`${API_BASE_URL}/dokumen`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API down');
    return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback dokumen data:', err.message);
    return fallbackDokumen;
  }
}
