import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const URUTAN_PRIORITAS = {
  mendesak: 0,
  tinggi: 1,
  sedang: 2,
  rendah: 3,
};

function bandingkanTugas(a, b) {
  // 1. Belum selesai (false) lebih dulu daripada sudah selesai (true)
  if (a.selesai !== b.selesai) {
    return a.selesai ? 1 : -1;
  }

  // 2. Prioritas: mendesak > tinggi > sedang > rendah
  const selisihPrioritas = URUTAN_PRIORITAS[a.prioritas] - URUTAN_PRIORITAS[b.prioritas];
  if (selisihPrioritas !== 0) {
    return selisihPrioritas;
  }

  // 3. Tenggat terdekat lebih dulu; null ditaruh paling akhir di kelompoknya
  if (a.tenggat !== b.tenggat) {
    if (a.tenggat === null) return 1;
    if (b.tenggat === null) return -1;
    return a.tenggat.localeCompare(b.tenggat);
  }

  // 4. Judul sesuai abjad tanpa membedakan huruf besar dan kecil
  return a.judul.localeCompare(b.judul, 'id', { sensitivity: 'base' });
}

export function urutkanTugas(daftar) {
  return daftar.toSorted(bandingkanTugas);
}

// Fungsi ini sudah jadi: membaca file JSON (sama seperti pelajaran 5).
async function bacaTugas() {
  const folderIni = path.dirname(fileURLToPath(import.meta.url));
  const teks = await readFile(path.join(folderIni, 'data', 'tugas.json'), 'utf-8');
  return JSON.parse(teks);
}

// Bagian ini hanya berjalan saat file dijalankan langsung (npm run tantangan),
// bukan saat diimpor oleh file tes.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tugas = await bacaTugas();
  const hasil = urutkanTugas(tugas);
  console.table(
    hasil.map((t) => ({
      judul: t.judul,
      prioritas: t.prioritas,
      tenggat: t.tenggat ?? '-',
      selesai: t.selesai ? 'ya' : 'belum',
    })),
  );
}
