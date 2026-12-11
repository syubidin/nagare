// Pemeriksa rahasia sederhana. Jalankan sebelum commit:  npm run cek:rahasia
//
// Yang diperiksa (hanya pada berkas yang DILACAK Git):
//   1. Berkas .env asli ikut terlacak (H4)   -> gagal
//   2. Nama variabel VITE_ yang memuat kata rahasia (H5) -> gagal
//   3. Pola kredensial yang umum bocor (alamat basis data berpassword, kunci privat, token) -> gagal
// Ini jaring pengaman dasar, bukan pengganti kehati-hatian. Di Fase 5 kita memasangnya ke CI.

import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

let daftar;
try {
  daftar = execFileSync('git', ['ls-files'], { cwd: akar, encoding: 'utf-8' })
    .split('\n')
    .filter(Boolean);
} catch {
  console.log('Belum ada repositori Git (jalankan `git init` dulu). Pemeriksaan dilewati.');
  process.exit(0);
}

const masalah = [];

for (const berkas of daftar) {
  const nama = path.basename(berkas);
  if (/^\.env(\..+)?$/.test(nama) && nama !== '.env.example') {
    masalah.push(`${berkas}: berkas .env ikut terlacak Git. Hapus dari Git dan rotasi rahasianya.`);
  }
}

// Pola dirakit dari potongan agar berkas ini sendiri tidak terdeteksi.
const pola = [
  {
    nama: 'alamat basis data berpassword',
    regex: new RegExp('mongodb(\\+srv)?:' + '//([^\\s:@/]+):([^\\s@/]+)@', 'g'),
    boleh: (cocok) => /[<{$]/.test(cocok), // placeholder seperti <user> atau ${PASSWORD}
  },
  { nama: 'kunci privat', regex: new RegExp('-----BEGIN [A-Z ]*PRIVATE ' + 'KEY-----') },
  { nama: 'token GitHub', regex: new RegExp('gh[pousr]_' + '[A-Za-z0-9]{36,}') },
  { nama: 'kunci akses AWS', regex: new RegExp('AK' + 'IA[0-9A-Z]{16}') },
];
const terlarang = /SECRET|TOKEN|PASSWORD|PRIVATE|MONGO/i;

for (const berkas of daftar) {
  if (/(^|\/)(node_modules|package-lock\.json)/.test(berkas)) continue;
  const lengkap = path.join(akar, berkas);
  let isi;
  try {
    if (statSync(lengkap).size > 1_000_000) continue;
    isi = readFileSync(lengkap, 'utf-8');
  } catch {
    continue;
  }
  if (isi.includes('\u0000')) continue; // berkas biner

  for (const p of pola) {
    for (const cocok of isi.matchAll(new RegExp(p.regex.source, 'g'))) {
      if (p.boleh?.(cocok[0])) continue;
      masalah.push(`${berkas}: terdeteksi ${p.nama}.`);
      break;
    }
  }
  for (const baris of isi.split('\n')) {
    const m = baris.match(/\bVITE_[A-Z0-9_]+/);
    if (m && terlarang.test(m[0])) {
      masalah.push(`${berkas}: nama ${m[0]} memuat kata rahasia; variabel VITE_ itu publik.`);
      break;
    }
  }
}

if (masalah.length > 0) {
  console.error('PEMERIKSAAN RAHASIA GAGAL:');
  for (const m of masalah) console.error('  -', m);
  process.exit(1);
}
console.log(`Aman: ${daftar.length} berkas terlacak diperiksa, tidak ada rahasia terdeteksi.`);
