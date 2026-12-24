// PELAJARAN 3: Promise
// Jalankan: npm run belajar:promise
//
// Promise = "surat janji". Fungsi yang lama tidak langsung memberi hasil, tapi memberi surat
// berisi janji: "nanti kuberi hasilnya". Janji punya 3 keadaan:
//   pending (menunggu)  ->  fulfilled (berhasil, ada nilai)  atau  rejected (gagal, ada error)

// Pembungkus kecil: fungsi yang mengembalikan Promise yang selesai setelah `ms` milidetik.
// Kita akan memakainya terus untuk "berpura-pura" mengakses database yang lambat.
function tunggu(ms, nilai) {
  return new Promise((selesai) => {
    setTimeout(() => selesai(nilai), ms);
  });
}

function gagalSetelah(ms, pesan) {
  return new Promise((_selesai, tolak) => {
    setTimeout(() => tolak(new Error(pesan)), ms);
  });
}

// 1) Rantai .then / .catch / .finally
console.log('--- 1) then / catch / finally ---');
await tunggu(200, 'papan Proyek Skripsi')
  .then((papan) => {
    console.log('Berhasil dapat:', papan);
    return papan.toUpperCase(); // nilai ini diteruskan ke .then berikutnya
  })
  .then((besar) => console.log('Diubah jadi:', besar))
  .catch((err) => console.log('Gagal:', err.message))
  .finally(() => console.log('Selesai (dijalankan berhasil maupun gagal)'));

// 2) Janji yang ditolak
console.log('\n--- 2) Promise yang gagal ---');
await gagalSetelah(100, 'Database tidak terjangkau')
  .then(() => console.log('Baris ini TIDAK akan tercetak'))
  .catch((err) => console.log('Ditangkap oleh catch:', err.message));

// 3) Berurutan vs bersamaan  <-- ini inti "waterfall" yang kita bahas di PRD bagian 12
console.log('\n--- 3) Berurutan vs bersamaan ---');

let t0 = Date.now();
await tunggu(300, 'papan');
await tunggu(300, 'anggota');
await tunggu(300, 'tugas');
console.log(`Berurutan (waterfall): ${Date.now() - t0} ms  (300 + 300 + 300)`);

t0 = Date.now();
const [papan, anggota, tugas] = await Promise.all([
  tunggu(900, 'papan'),
  tunggu(300, 'anggota'),
  tunggu(300, 'tugas'),
]);
console.log(`Bersamaan (Promise.all): ${Date.now() - t0} ms ->`, papan, anggota, tugas);
console.log('Ketiganya tidak saling bergantung, jadi kirim bersamaan. Hemat waktu pengguna.');

// 4) Promise.all gagal total jika SATU gagal. Promise.allSettled menunggu semuanya.
console.log('\n--- 4) allSettled ---');
const hasil = await Promise.allSettled([
  tunggu(50, 'oke'),
  gagalSetelah(80, 'yang ini gagal'),
  tunggu(120, 'oke juga'),
]);
for (const h of hasil) {
  console.log(h.status, '->', h.status === 'fulfilled' ? h.value : h.reason.message);
}

// ----- COBA SENDIRI -----
// a) Di bagian 3, ubah salah satu tunggu(300, ...) menjadi tunggu(900, ...). Berapa total waktu
//    versi Promise.all sekarang? (900ms) Kenapa? (karena eksekusi dilakukan bersamaan, jadi selesainya menunggu yang paling lama)
// b) Di bagian 4, ganti Promise.allSettled menjadi Promise.all. Apa yang terjadi? (Petunjuk:
//    program akan error. Itu disengaja; pelajari pesannya lalu kembalikan.) (karena Promise.all akan langsung menolak jika salah satu promise gagal, sehingga tidak menunggu yang lain selesai)
