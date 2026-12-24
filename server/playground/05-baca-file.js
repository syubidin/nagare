// PELAJARAN 5: Membaca file JSON dengan benar
// Jalankan: npm run belajar:file
//
// Ini persis keterampilan yang kamu pakai di tantangan Fase 0.

import { readFile } from 'node:fs/promises'; // versi fs yang mengembalikan Promise (bisa di-await)
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// MASALAH: di ES Modules tidak ada variabel `__dirname` (folder file ini) seperti di gaya lama.
// SOLUSI: hitung sendiri dari import.meta.url.
const folderIni = path.dirname(fileURLToPath(import.meta.url));

// Kenapa tidak menulis './data/tugas.json' saja? Karena path relatif dihitung dari folder TEMPAT
// KAMU MENJALANKAN perintah, bukan dari folder file ini. Menyusun path dari lokasi file adalah
// cara yang tidak bergantung dari mana program dijalankan.
const lokasiFile = path.join(folderIni, '..', 'challenge', 'data', 'tugas.json');

async function bacaTugas() {
  try {
    const teks = await readFile(lokasiFile, 'utf-8'); // hasilnya string
    return JSON.parse(teks); // ubah string JSON menjadi array/objek JavaScript
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new Error(`File tidak ditemukan: ${lokasiFile}`);
    }
    if (err instanceof SyntaxError) {
      throw new Error(`Isi file bukan JSON yang valid: ${err.message}`);
    }
    throw err; // error lain yang tidak kita duga: lempar lagi, jangan disembunyikan
  }
}

const tugas = await bacaTugas();
console.log(`Terbaca ${tugas.length} tugas. Tiga pertama:`);
console.table(tugas.slice(0, 3));

// ----- COBA SENDIRI -----
// a) Ubah nama file di lokasiFile menjadi 'tidak-ada.json'. Pesan error apa yang muncul? (ditangkap oleh blok catch, dan menampilkan pesan "File tidak ditemukan: ...")
// b) Buka tugas.json, hapus satu koma sehingga JSON-nya rusak, lalu jalankan lagi. (hasilnya adalah error SyntaxError, dan menampilkan pesan "Isi file bukan JSON yang valid: ...") (Lalu perbaiki!)
