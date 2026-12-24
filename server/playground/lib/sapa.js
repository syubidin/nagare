// File ini adalah sebuah "modul": satu file yang menyimpan potongan kode untuk dipakai file lain.
// Kata kunci `export` berarti: "bagian ini boleh diambil oleh file lain".

// Named export: diambil dengan menyebut namanya persis, di dalam kurung kurawal { }.
export function sapa(nama) {
  return `Halo, ${nama}! Selamat datang di Nagare.`;
}

export function selamatPagi() {
  return `Selamat pagi! Semoga harimu menyenangkan.`;
}

export const NAMA_APLIKASI = 'Nagare';

// Default export: satu "bintang utama" per file. Saat diimpor, kita bebas memberi nama apa saja.
export default function hitungMundur(angka) {
  const hasil = [];
  for (let i = angka; i >= 1; i--) {
    hasil.push(i);
  }
  return hasil;
}
