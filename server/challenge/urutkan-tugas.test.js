// Tes otomatis untuk tantangan. Kamu TIDAK perlu mengubah file ini.
// Dijalankan dengan:  npm run tantangan:tes
// Memakai pustaka tes bawaan Node.js (node:test), jadi tidak perlu memasang apa pun.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { urutkanTugas } from './urutkan-tugas.js';

const t = (id, judul, prioritas, tenggat, selesai = false) => ({
  id,
  judul,
  prioritas,
  tenggat,
  selesai,
});
const idHasil = (daftar) => urutkanTugas(daftar).map((x) => x.id);

test('tugas yang belum selesai tampil sebelum yang sudah selesai', () => {
  const data = [
    t(1, 'A', 'mendesak', '2026-12-01', true),
    t(2, 'B', 'rendah', '2026-12-30', false),
  ];
  assert.deepEqual(idHasil(data), [2, 1]);
});

test('prioritas: mendesak > tinggi > sedang > rendah', () => {
  const data = [
    t(1, 'A', 'rendah', '2026-12-01'),
    t(2, 'B', 'mendesak', '2026-12-01'),
    t(3, 'C', 'sedang', '2026-12-01'),
    t(4, 'D', 'tinggi', '2026-12-01'),
  ];
  assert.deepEqual(idHasil(data), [2, 4, 3, 1]);
});

test('tenggat terdekat lebih dulu', () => {
  const data = [
    t(1, 'A', 'sedang', '2026-12-20'),
    t(2, 'B', 'sedang', '2026-12-05'),
    t(3, 'C', 'sedang', '2026-12-10'),
  ];
  assert.deepEqual(idHasil(data), [2, 3, 1]);
});

test('tanpa tenggat (null) ditaruh paling akhir dalam kelompoknya', () => {
  const data = [
    t(1, 'A', 'sedang', null),
    t(2, 'B', 'sedang', '2026-12-31'),
    t(3, 'C', 'rendah', '2026-12-01'),
  ];
  // kelompok "sedang": B (ada tenggat) dulu, lalu A (null); "rendah" menyusul.
  assert.deepEqual(idHasil(data), [2, 1, 3]);
});

test('jika semua sama, urutkan judul sesuai abjad tanpa membedakan huruf besar dan kecil', () => {
  const data = [
    t(1, 'cuci', 'sedang', null),
    t(2, 'Bakar', 'sedang', null),
    t(3, 'adon', 'sedang', null),
  ];
  assert.deepEqual(idHasil(data), [3, 2, 1]);
});

test('prioritas lebih penting daripada tenggat', () => {
  const data = [t(1, 'A', 'rendah', '2026-12-01'), t(2, 'B', 'mendesak', '2026-12-30')];
  assert.deepEqual(idHasil(data), [2, 1]);
});

test('array asli tidak boleh berubah', () => {
  const data = [t(1, 'A', 'rendah', null), t(2, 'B', 'mendesak', null)];
  const salinan = structuredClone(data);
  const hasil = urutkanTugas(data);
  assert.deepEqual(data, salinan, 'array asli ikut berubah');
  assert.notEqual(hasil, data, 'harus mengembalikan array baru');
});

test('daftar kosong menghasilkan daftar kosong', () => {
  assert.deepEqual(urutkanTugas([]), []);
});

test('hasil pada data sungguhan di data/tugas.json', async () => {
  const { readFile } = await import('node:fs/promises');
  const teks = await readFile(new URL('./data/tugas.json', import.meta.url), 'utf-8');
  const ids = idHasil(JSON.parse(teks));
  assert.deepEqual(ids, [2, 11, 6, 12, 7, 10, 1, 3, 4, 9, 5, 8]);
});
