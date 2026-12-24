// PELAJARAN 4: async / await
// Jalankan: npm run belajar:async
//
// async/await hanyalah cara menulis Promise agar terbaca seperti kode biasa dari atas ke bawah.
//   - `async` di depan fungsi: fungsi ini SELALU mengembalikan Promise.
//   - `await` di depan Promise: "jeda fungsi INI sampai janjinya selesai, tapi program lain tetap
//     jalan" (koki tidak berdiri diam, hanya fungsi ini yang menunggu).

const tunggu = (ms, nilai) => new Promise((selesai) => setTimeout(() => selesai(nilai), ms));

// Tiruan fungsi akses database. Nanti ini diganti Mongoose di Fase 2.
async function ambilPapan(id) {
  await tunggu(200);
  return { id, nama: 'Proyek Skripsi' };
}
async function ambilAnggota() {
  await tunggu(200);
  return [{ nama: 'Raka' }, { nama: 'Sinta' }];
}
async function ambilTugas(id) {
  await tunggu(200);
  if (id === 'papan-rusak') throw new Error('Papan tidak ditemukan');
  return [{ judul: 'Rapikan daftar pustaka' }, { judul: 'Susun bab 4' }];
}

// 1) Versi lambat: setiap await menunggu yang sebelumnya, padahal tidak saling bergantung.
async function muatPapanLambat(id) {
  const papan = await ambilPapan(id);
  const anggota = await ambilAnggota(id);
  const tugas = await ambilTugas(id);
  return { papan, anggota, tugas };
}

// 2) Versi cepat: mulai ketiganya bersamaan, tunggu semuanya sekaligus.
async function muatPapanCepat(id) {
  const [papan, anggota, tugas] = await Promise.all([
    ambilPapan(id),
    ambilAnggota(id),
    ambilTugas(id),
  ]);
  return { papan, anggota, tugas };
}

let t0 = Date.now();
await muatPapanLambat('papan-1');
console.log(`Lambat: ${Date.now() - t0} ms`);

t0 = Date.now();
const data = await muatPapanCepat('papan-1');
console.log(`Cepat : ${Date.now() - t0} ms`);
console.log(
  `Hasil: papan "${data.papan.nama}", ${data.anggota.length} anggota, ${data.tugas.length} tugas`,
);

// 3) Error ditangani dengan try / catch, sama seperti kode biasa.
console.log('\n--- Menangani error ---');
try {
  await muatPapanCepat('papan-1');
  console.log('Baris ini tidak tercapai');
} catch (err) {
  console.log('Ditangkap:', err.message);
}

// 4) KESALAHAN KLASIK: forEach tidak menunggu await di dalamnya.
console.log('\n--- Jebakan forEach ---');
const daftar = [1, 2, 3];

daftar.forEach(async (n) => {
  await tunggu(50);
  console.log('di dalam forEach, angka', n);
});
console.log('Baris ini tercetak LEBIH DULU, forEach tidak menunggu.');
await tunggu(200);

console.log('Versi benar, pakai for...of:');
for (const n of daftar) {
  await tunggu(50);
  console.log('di dalam for...of, angka', n);
}
console.log('Sekarang baris ini baru tercetak setelah semuanya selesai.');

// ----- COBA SENDIRI -----
// a) Di muatPapanCepat, hilangkan kata `await` di depan Promise.all. Apa isi variabel `papan`? (isinya adalah Promise, karena fungsi async selalu mengembalikan Promise. Jadi kita harus menunggu Promise itu selesai untuk mendapatkan hasilnya.)
//    (Petunjuk: tambahkan console.log(papan).) Itulah arti "Promise belum selesai".
// b) Ubah 'papan-rusak' menjadi 'papan-1'. Apakah blok catch masih berjalan? (tidak, karena kondisi if di ambilTugas tidak terpenuhi, jadi tidak dilempar error)
