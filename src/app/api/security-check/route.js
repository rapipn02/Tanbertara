import { NextResponse } from 'next/server';
import { readdir, stat } from 'fs/promises';
import path from 'path';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { isSafeOptionalAssetPath } from '@/lib/validators';

// Kata kunci yang lazim ditanam penyusup judol di situs pemerintahan.
// Situs nagari tidak punya alasan memuat satu pun kata ini, jadi kecocokan
// apa pun layak diperiksa.
const JUDOL_RE = /(slot|gacor|maxwin|jackpot|togel|toto|judi|bandar|casino|rtp\s*live|zeus|olympus|sbobet|deposit\s*pulsa|situs\s*terpercaya|link\s*alternatif)/i;

// model -> kolom URL yang dirender sebagai href/src di halaman publik
const URL_COLUMNS = [
  ['dokumen', 'fileUrl'],
  ['gallery', 'url'],
  ['news', 'gambar'],
  ['agenda', 'gambar'],
  ['umkm', 'gambar'],
  ['potential', 'gambar'],
  ['perangkatNagari', 'foto'],
];

// model -> kolom teks yang ikut terindeks mesin pencari
const TEXT_COLUMNS = [
  ['news', ['judul', 'ringkasan', 'penulis', 'konten']],
  ['potential', ['judul', 'kategori', 'deskripsi']],
  ['umkm', ['nama', 'kategori', 'pemilik', 'harga', 'deskripsi']],
  ['agenda', ['judul', 'kategori', 'lokasi', 'deskripsi']],
  ['gallery', ['caption', 'jorong', 'description']],
  ['dokumen', ['nama', 'kategori']],
  ['jorong', ['nama', 'deskripsi']],
  ['danaTransparansi', ['kategori', 'keterangan']],
  ['perangkatNagari', ['nama', 'jabatan', 'sambutan']],
];

function textOf(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  return JSON.stringify(value); // kolom Json seperti news.konten dan profile.misi
}

export async function GET(request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const hasil = {
    diperiksaPada: new Date().toISOString(),
    urlKeluarSitus: [],
    kataKunciJudol: [],
    berkasYatim: [],
    galat: [],
  };

  const urlTerpakai = new Set();

  // 1. URL yang menunjuk ke luar situs. Tanda paling jelas penyisipan tautan.
  for (const [model, kolom] of URL_COLUMNS) {
    try {
      const rows = await prisma[model].findMany({ select: { id: true, [kolom]: true } });
      for (const row of rows) {
        const nilai = row[kolom];
        if (nilai) urlTerpakai.add(String(nilai));
        if (!isSafeOptionalAssetPath(nilai)) {
          hasil.urlKeluarSitus.push({ tabel: model, kolom, id: String(row.id), nilai: String(nilai).slice(0, 200) });
        }
      }
    } catch (error) {
      hasil.galat.push(`URL ${model}.${kolom}: ${error.code || 'gagal dibaca'}`);
    }
  }

  // 2. Kata kunci judi di kolom yang terindeks Google.
  for (const [model, kolom] of TEXT_COLUMNS) {
    try {
      const rows = await prisma[model].findMany({ select: { id: true, ...Object.fromEntries(kolom.map(k => [k, true])) } });
      for (const row of rows) {
        for (const k of kolom) {
          const cocok = textOf(row[k]).match(JUDOL_RE);
          if (cocok) {
            hasil.kataKunciJudol.push({ tabel: model, kolom: k, id: String(row.id), kata: cocok[0] });
          }
        }
      }
    } catch (error) {
      hasil.galat.push(`Teks ${model}: ${error.code || 'gagal dibaca'}`);
    }
  }

  // 3. Berkas di public/uploads yang tidak dirujuk baris mana pun. Sebagian
  //    wajar (sisa data yang dihapus), tapi di sinilah berkas titipan muncul.
  try {
    const dir = path.join(process.cwd(), 'public/uploads');
    const entries = await readdir(dir);
    for (const nama of entries) {
      if (nama === '.gitkeep') continue;
      if (urlTerpakai.has(`/uploads/${nama}`)) continue;
      const info = await stat(path.join(dir, nama));
      hasil.berkasYatim.push({
        nama,
        ukuranKb: Math.round(info.size / 1024),
        diubah: info.mtime.toISOString(),
      });
    }
    hasil.berkasYatim.sort((a, b) => b.diubah.localeCompare(a.diubah));
  } catch (error) {
    hasil.galat.push(`Folder unggahan: ${error.code || 'gagal dibaca'}`);
  }

  hasil.aman =
    hasil.urlKeluarSitus.length === 0 &&
    hasil.kataKunciJudol.length === 0 &&
    hasil.galat.length === 0;

  return NextResponse.json(hasil);
}
