// TANTANGAN FASE 0: urutkan daftar tugas
// Jalankan program : npm run tantangan
// Jalankan tes     : npm run tantangan:tes   (tes akan GAGAL dulu; tugasmu membuatnya LULUS)
//
// Baca instruksi lengkapnya di docs/FASE-0-PANDUAN.md bagian "Tantangan".
//
// ATURAN PENGURUTAN (dari yang paling penting):
//   1. Tugas yang BELUM selesai tampil lebih dulu daripada yang sudah selesai.
//   2. Lalu berdasarkan prioritas:  mendesak > tinggi > sedang > rendah.
//   3. Lalu berdasarkan tenggat yang paling dekat (tanggal lebih awal lebih dulu).
//      Tugas TANPA tenggat (null) ditaruh paling akhir dalam kelompoknya.
//   4. Jika semuanya sama, urutkan judul sesuai abjad (huruf besar dan kecil dianggap sama).
//
// SYARAT TAMBAHAN:
//   - Jangan mengubah array asli. Kembalikan array BARU. (Petunjuk: salin dulu atau pakai toSorted.)
//   - Tenggat berformat 'YYYY-MM-DD', jadi membandingkannya sebagai teks sudah benar urutannya.
//
// Kamu boleh menambah fungsi bantu di file ini. Jangan ubah nama `urutkanTugas` (dipakai oleh tes).

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function urutkanTugas(daftar) {
  // TODO: tulis kodemu di sini.
  // Sekarang fungsi ini hanya mengembalikan daftar apa adanya, jadi tes akan gagal.
  return daftar;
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
