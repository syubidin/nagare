# Nagare (流れ)

Papan Kanban dan pengelola tugas: *pekerjaan mengalir, bukan menumpuk.*
Proyek belajar sekaligus alat yang benar-benar bisa dipakai. Stack: Node.js, Express, MongoDB, React.

Dokumen acuan: **PRD Nagare** (apa yang dibangun dan kenapa) dan **Design System Nagare**
(tampilan, gerak, dan suara). Setiap iterasi berpaku pada keduanya.

## Mulai dari sini

Buka **[docs/FASE-0-PANDUAN.md](docs/FASE-0-PANDUAN.md)** dan ikuti dari atas ke bawah.

## Struktur proyek

```
nagare/
├─ docs/                  panduan belajar dan catatanmu
├─ client/                aplikasi React (diisi di Fase 6)
└─ server/
   ├─ playground/         enam skrip pelajaran Fase 0
   ├─ scripts/            pemeriksa rahasia
   ├─ challenge/          tantangan Fase 0 beserta tes otomatisnya
   └─ src/                tempat kode API sebenarnya (diisi mulai Fase 1)
      ├─ config/  models/  routes/  controllers/
      └─ services/  middleware/  schemas/  utils/
```

## Aturan rahasia (ringkas)

Rahasia (password database, `JWT_SECRET`) **hanya hidup di server**, lewat `server/.env` yang tidak
pernah di-commit. Client tidak memegang rahasia; variabel `VITE_*` bersifat publik.
Penjelasan lengkap: Pelajaran 6 di panduan, dan PRD bagian 9.2.

## Perintah cepat (jalankan dari folder `server/`)

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Memasang dependensi (cukup sekali) |
| `npm run belajar:modul` | Pelajaran 1: ES Modules |
| `npm run belajar:eventloop` | Pelajaran 2: event loop |
| `npm run belajar:promise` | Pelajaran 3: Promise |
| `npm run belajar:async` | Pelajaran 4: async/await |
| `npm run belajar:file` | Pelajaran 5: membaca file JSON |
| `npm run belajar:env` | Pelajaran 6: environment variable dan rahasia |
| `npm run cek:rahasia` | Memeriksa bahwa tidak ada rahasia yang akan ikut ter-commit |
| `npm run tantangan` | Menjalankan program tantangan |
| `npm run tantangan:tes` | Menjalankan tes tantangan |
| `npm run lint` | Memeriksa gaya dan kesalahan kode |
| `npm run format` | Merapikan kode otomatis |
