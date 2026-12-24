// PELAJARAN 2: Event loop (kenapa Node.js tidak "menunggu")
// Jalankan: npm run belajar:eventloop
//
// ANALOGI: Bayangkan sebuah restoran dengan SATU koki (JavaScript hanya punya satu "utas" eksekusi).
// - Pekerjaan yang cepat langsung dimasak koki.
// - Pekerjaan yang lama (baca file, tanya database, tunggu jaringan) diserahkan ke "pelayan di dapur
//   belakang" (sistem operasi). Koki tidak berdiri menunggu; ia lanjut memasak pesanan lain.
// - Begitu pelayan selesai, pesanan masuk ke antrean. Koki mengambilnya saat tangannya kosong.
// - "Event loop" adalah aturan yang memutuskan kapan koki mengambil pesanan dari antrean.
//
// Ada dua antrean. Antrean VIP (microtask: Promise `.then` dan `await`) selalu dikosongkan dulu,
// baru antrean biasa (timer seperti setTimeout).

console.log('2. Selesai kode biasa (tapi program belum berhenti!)');

console.log('1. Mulai (kode biasa, langsung dikerjakan)');

setTimeout(() => {
  console.log('4. setTimeout 0 ms (antrean biasa, menunggu giliran)');
}, 0);

Promise.resolve().then(() => {
  console.log('3. Promise.then (antrean VIP / microtask)');
});

// TEBAKAN dulu sebelum menjalankan: urutan angka berapa yang akan tercetak?
// Hasil yang benar: 1, 2, 3, 4. Perhatikan dua hal:
//   - `Promise.then` dijalankan SETELAH semua kode biasa selesai, walau Promise-nya sudah siap.
//   - setTimeout 0 ms pun TETAP paling akhir, karena "0 ms" berarti "secepatnya setelah koki
//     selesai", bukan "sekarang juga". Antrean VIP selalu didahulukan.
//
// Catatan tambahan: Node.js juga punya process.nextTick dan setImmediate. Keduanya jarang kamu
// butuhkan, dan urutannya terhadap Promise berbeda antara gaya lama (CommonJS) dan ES Modules.
// Karena itu: jangan menulis kode yang bergantung pada urutan tersebut.

// ---------------------------------------------------------------------------------------------
// BAGIAN B: apa yang terjadi kalau koki sibuk?
// Kita minta timer berbunyi dalam 100 ms, tapi kita sengaja menyibukkan koki selama 500 ms.
// Timer tidak bisa menyela. Ia terpaksa menunggu.
const mulai = Date.now();

setTimeout(() => {
  const terlambat = Date.now() - mulai;
  console.log(`5. Timer 100 ms ini baru berbunyi setelah ${terlambat} ms (terlambat!)`);
  console.log('   Pelajaran: kode yang menghitung terlalu lama MEMBLOKIR semua pengguna server.');
}, 100);

const sampai = Date.now() + 2000;
while (Date.now() < sampai) {
  // sibuk menghitung... (jangan lakukan ini di server sungguhan!)
}

// ----- COBA SENDIRI -----
// a) Ubah 500 menjadi 2000. Apa yang berubah pada angka "terlambat"?
// b) Pindahkan baris console.log nomor 2 ke paling atas. Apakah urutan 3 dan 4 ikut berubah?
