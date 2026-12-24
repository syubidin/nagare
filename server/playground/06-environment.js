// PELAJARAN 6: Environment variable dan rahasia
//
// Persiapan (sekali): salin .env.example menjadi .env, lalu isi JWT_SECRET (lihat panduan).
// Jalankan: npm run belajar:env
//
// ANALOGI: kode program itu seperti papan pengumuman, siapa pun yang membaca repositori bisa
// melihatnya. Rahasia (password database, kunci penanda tangan token) harus disimpan di BRANKAS
// yang terpisah dari kode. Brankas itu bernama environment variable.
//
// - Di komputermu: berkas `.env` (masuk .gitignore, tidak pernah di-commit).
// - Di internet (produksi): pengaturan Environment di dashboard layanan hosting.
//
// Perintah di package.json memakai `node --env-file=.env ...`. Bendera itu meminta Node.js
// memuat isi .env ke dalam `process.env` sebelum program dimulai.

// Aturan 1: nilai di process.env SELALU string (atau undefined bila tidak ada).
// Aturan 2: JANGAN percaya isinya begitu saja. Periksa SAAT PROGRAM MULAI. Bila salah, berhenti
//           dengan pesan jelas (fail fast), jangan berjalan setengah-setengah.

class KonfigurasiError extends Error {}

// Pesan error hanya menyebut NAMA variabel, tidak pernah NILAI-nya.
function wajib(nama) {
  const nilai = process.env[nama];
  if (nilai === undefined || nilai.trim() === '') {
    throw new KonfigurasiError(`Variabel ${nama} wajib diisi (periksa berkas .env).`);
  }
  return nilai.trim();
}

function angka(nama, bawaan) {
  const mentah = process.env[nama];
  if (mentah === undefined || mentah.trim() === '') return bawaan;
  const hasil = Number(mentah);
  if (!Number.isInteger(hasil) || hasil < 1 || hasil > 65535) {
    throw new KonfigurasiError(`Variabel ${nama} harus berupa angka port yang valid (1-65535).`);
  }
  return hasil;
}

function jwtSecret() {
  const nilai = wajib('JWT_SECRET');
  if (nilai.length < 32) {
    throw new KonfigurasiError('JWT_SECRET terlalu pendek: minimal 32 karakter acak.');
  }
  if (/ganti|contoh|rahasia|secret|password/i.test(nilai)) {
    throw new KonfigurasiError('JWT_SECRET masih berupa nilai contoh. Buat nilai acak sungguhan.');
  }
  return nilai;
}

function clientOrigin() {
  const nilai = wajib('CLIENT_ORIGIN');
  if (nilai === '*') {
    throw new KonfigurasiError('CLIENT_ORIGIN tidak boleh "*". Tulis alamat frontend yang persis.');
  }
  return nilai;
}

// Satu pintu konfigurasi: bagian lain program mengimpor objek ini, bukan membaca process.env
// sembarangan. Object.freeze membuatnya tidak bisa diubah-ubah di tengah jalan.
// (Di proyek sungguhan ini menjadi berkas src/config/env.js dengan validasi Zod di Fase 1.)
let config;
try {
  config = Object.freeze({
    port: angka('PORT', 3000),
    jwtSecret: jwtSecret(),
    clientOrigin: clientOrigin(),
  });
} catch (err) {
  if (err instanceof KonfigurasiError) {
    console.error('Konfigurasi tidak valid:', err.message);
    console.error('Server TIDAK dijalankan. Perbaiki .env lalu coba lagi.');
    process.exit(1);
  }
  throw err;
}

console.log('Konfigurasi valid.');
console.log('  port         :', config.port);
console.log('  clientOrigin :', config.clientOrigin);

// Aturan 3: JANGAN pernah mencetak nilai rahasia. Cukup tunjukkan bahwa ia terpasang.
console.log(
  `  jwtSecret    : terpasang (${config.jwtSecret.length} karakter, nilainya disembunyikan)`,
);
// BAHAYA, jangan lakukan:  console.log(process.env)  atau  console.log(config)
// Log sering disimpan, dikirim ke layanan lain, dan dibaca banyak orang.

// ---------------------------------------------------------------------------------------------
// Aturan 4: pesan error bisa "membocorkan" rahasia tanpa sengaja. Contoh nyata: kegagalan
// koneksi MongoDB kerap menyertakan connection string LENGKAP beserta passwordnya. Kita belajar
// menyamarkannya sebelum dicatat. (Alamat di bawah PALSU dan sengaja dirakit dari potongan.)
const alamatPalsu =
  'mongodb+srv://' + 'pengguna:katasandi123' + '@cluster0.contoh.mongodb.net/nagare';

function sembunyikanKredensial(teks) {
  // Ganti bagian "user:password@" pada alamat apa pun yang berawalan skema://
  return teks.replace(/([a-z][a-z0-9+.-]*:\/\/)[^\s/@]+@/gi, '$1***@');
}

const pesanError = `Gagal terhubung ke ${alamatPalsu}: timeout`;
console.log('\nSebelum disamarkan:', pesanError);
console.log('Sesudah disamarkan:', sembunyikanKredensial(pesanError));

// ----- COBA SENDIRI -----
// a) Hapus baris JWT_SECRET dari .env lalu jalankan lagi. Perhatikan pesannya: menyebut NAMA
//    variabel, bukan nilainya. Kembalikan setelah mencoba. (terjadi error KonfigurasiError, dan menampilkan pesan "Variabel JWT_SECRET wajib diisi)
// b) Ubah JWT_SECRET menjadi "pendek". Apa pesan errornya? (terjadi error KonfigurasiError, dan menampilkan pesan "JWT_SECRET terlalu pendek: minimal 32 karakter acak.")
// c) Ubah PORT menjadi abc. Lalu ubah menjadi 3000 lagi. (terjadi error KonfigurasiError, dan menampilkan pesan "Variabel PORT harus berupa angka port yang valid (1-65535).")
// d) Pikirkan: kenapa client (React) TIDAK BOLEH memegang JWT_SECRET? (Petunjuk: apa yang terjadi
//    pada semua kode client saat pengguna membuka halamanmu di browser?) (Jawaban: Karena kode client dapat dilihat oleh siapa saja yang mengakses halaman web, sehingga jika JWT_SECRET ada di sana, orang lain bisa melihat dan menyalahgunakannya untuk membuat token palsu.)
