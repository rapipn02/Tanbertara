export const BULAN_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const HARI_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function formatTanggalIndonesia(isoDateString) {
  if (!isoDateString) return '';
  const d = new Date(isoDateString);
  if (Number.isNaN(d.getTime())) return isoDateString;
  return `${d.getUTCDate()} ${BULAN_ID[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function parseIndonesianDateToISO(text) {
  if (!text) return null;
  const match = /^(\d{1,2})\s+([A-Za-zÀ-ÿ]+)\s+(\d{4})$/.exec(text.trim());
  if (!match) return null;
  const [, day, monthName, year] = match;
  const monthIndex = BULAN_ID.findIndex(m => m.toLowerCase() === monthName.toLowerCase());
  if (monthIndex === -1) return null;
  const iso = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return iso;
}

export function getAgendaDisplayFields(dateInput) {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return { hari: '', tglAngka: '', bulan: '' };
  return {
    hari: HARI_ID[d.getUTCDay()],
    tglAngka: String(d.getUTCDate()),
    bulan: BULAN_ID[d.getUTCMonth()].substring(0, 3).toUpperCase(),
  };
}
