// PELAJARAN 1: ES Modules (import dan export)
// Jalankan: npm run belajar:modul
//
// Mengapa ini penting? Server kita nanti terdiri dari puluhan file (routes, models, services, ...).
// Modul adalah cara agar tiap file punya satu tugas dan bisa saling memakai.
//
// Kenapa bisa pakai `import` di sini? Karena package.json kita berisi  "type": "module".
// Tanpa baris itu, Node.js menganggap file .js memakai gaya lama (CommonJS: require/module.exports)
// dan `import` akan error.

// 1) Named import: nama di dalam { } harus sama persis dengan nama export.
// 2) Default import: tanpa kurung kurawal, dan namanya bebas.
// 3) Di Node.js, path file relatif WAJIB lengkap dengan ekstensi `.js`. (Berbeda dari kebanyakan
//    tutorial React yang boleh menulis './lib/sapa' saja.)
import hitungMundur, { sapa, selamatPagi, NAMA_APLIKASI } from './lib/sapa.js';

console.log(sapa('Syuby'));
console.log(selamatPagi());
console.log('Nama aplikasi:', NAMA_APLIKASI);
console.log('Hitung mundur dari 5:', hitungMundur(5));

// `import.meta.url` adalah alamat file ini sendiri. Kita akan memakainya di pelajaran 5.
console.log('Alamat file ini:', import.meta.url);

// ----- COBA SENDIRI -----
// a) Ubah 'Raka' menjadi namamu lalu jalankan lagi.
// b) Hapus `.js` dari path import di atas. Apa pesan errornya? (Kembalikan setelah mencoba.)
// c) Tambahkan fungsi baru `selamatPagi` di lib/sapa.js, export, lalu impor dan panggil di sini.
