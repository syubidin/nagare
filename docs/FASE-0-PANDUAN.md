# Fase 0: Fondasi

Selamat datang di Fase 0. Aku guru kamu di sini, jadi aku akan menjelaskan **kenapa** sebelum
**bagaimana**, dan tidak ada langkah yang kulewatkan. Kalau ada kata yang belum kamu kenal,
itu wajar. Kita bahas di tempatnya.

**Perkiraan waktu:** 1 minggu santai (sekitar 5 sampai 8 jam).

## Yang akan kamu punya di akhir fase ini

1. Alat kerja yang siap: terminal, editor, Node.js, npm, dan Git.
2. Repositori Nagare yang rapi dan sudah ada di GitHub.
3. Pemahaman tentang modul, Promise, async/await, dan event loop (jantung Node.js).
4. Satu program kecil buatanmu sendiri yang lulus tes otomatis.
5. Kebiasaan menjaga rahasia sejak hari pertama: environment variable, `.env`, dan pemeriksa otomatis.

## Peta isi

| Bagian | Isi |
| --- | --- |
| 1 | Mengenal terminal |
| 2 | Memasang alat: Git, Node.js, VS Code |
| 3 | Membuka proyek dan memahami isinya |
| 4 | Memahami `package.json` dan npm |
| 5 | Git: commit pertama dan GitHub |
| 6 | Enam pelajaran Node.js (termasuk rahasia dan environment variable) |
| 7 | Tantangan: bagian terpenting |
| 8 | Merapikan kode (linter dan formatter) |
| 9 | Cek paham dan daftar selesai |
| 10 | Kalau ada yang error |

---

## 1. Mengenal terminal

**Apa itu?** Terminal adalah jendela tempat kamu memberi perintah ke komputer dengan **mengetik**,
bukan mengeklik. Developer memakainya terus karena perintah bisa diulang, dicatat, dan
diotomatisasi.

**Cara membukanya**

- Windows: cari **Terminal** atau **PowerShell** di menu Start. Setelah memasang Git (bagian 2)
  kamu juga punya **Git Bash**. Boleh pakai yang mana saja; panduan ini cocok untuk semuanya.
- macOS: tekan `Cmd + Spasi`, ketik **Terminal**.
- Linux: biasanya `Ctrl + Alt + T`.

**Lima perintah yang cukup untuk hari ini**

| Perintah | Artinya | Contoh |
| --- | --- | --- |
| `pwd` | Aku sedang di folder mana? | `pwd` |
| `ls` (Windows lama: `dir`) | Tampilkan isi folder | `ls` |
| `cd` | Pindah folder | `cd Documents` |
| `cd ..` | Naik satu folder | `cd ..` |
| `mkdir` | Buat folder baru | `mkdir percobaan` |

Tips: tekan **Tab** untuk melengkapi nama folder otomatis, dan tombol **panah atas** untuk
mengulang perintah sebelumnya. Dua kebiasaan ini menghemat banyak waktu.

**Latihan 1 (2 menit):** buka terminal, ketik `pwd`, lalu `ls`, lalu `mkdir percobaan`,
`cd percobaan`, `pwd`. Kamu baru saja membuat folder dan masuk ke dalamnya.

---

## 2. Memasang alat

Kita butuh tiga alat. Pasang **secara berurutan**, lalu **tutup dan buka lagi terminalnya** setelah
selesai (supaya terminal mengenali program baru).

### 2.1 Git (pencatat riwayat kode)

**Kenapa?** Git menyimpan riwayat setiap perubahan kodemu, seperti fitur *undo* tanpa batas yang
bisa kembali ke kondisi kapan pun. Ia juga cara kita menaruh kode di GitHub.

- Windows: unduh dari <https://git-scm.com/downloads>, jalankan installer, **terima pilihan bawaan**
  (klik Next terus).
- macOS: ketik `git --version` di terminal. Jika belum ada, macOS menawarkan pemasangan; setujui.
  Alternatif: `brew install git` bila kamu memakai Homebrew.
- Linux (Ubuntu/Debian): `sudo apt install git`.

### 2.2 Node.js (mesin penjalan JavaScript di luar browser)

**Kenapa?** JavaScript awalnya hanya hidup di dalam browser. Node.js membawa mesin yang sama
(V8, milik Chrome) ke komputer biasa, sehingga JavaScript bisa membaca file, membuka koneksi
jaringan, dan menjadi **server**. Itulah yang akan kita pakai untuk API Nagare.

- Buka <https://nodejs.org> dan unduh versi berlabel **LTS** (*Long Term Support*: versi stabil
  yang didukung lama). Jalankan installer dan terima pilihan bawaan.
- Proyek ini membutuhkan **Node.js 22 atau lebih baru**. Versi LTS yang kamu unduh sekarang sudah
  memenuhi syarat. Pada pekan penulisan panduan ini Node.js juga merilis pembaruan keamanan,
  jadi mengunduh versi terbaru dari situs resmi adalah pilihan terbaik.
- Linux: unduh dari situs yang sama, atau pakai *version manager* seperti nvm (cari
  "nvm github" untuk perintah pemasangan terbaru). Hindari `apt install nodejs` bila versinya
  lebih lama dari 22.

### 2.3 Visual Studio Code (editor kode)

Unduh dari <https://code.visualstudio.com> dan pasang. Saat proyek dibuka nanti, VS Code akan
menawarkan memasang ekstensi yang kita rekomendasikan (ESLint, Prettier, EditorConfig). Terima.

### 2.4 Periksa semuanya

Buka terminal **baru** dan ketik:

```
node -v
npm -v
git --version
```

Hasil yang diharapkan kira-kira begini (angkanya boleh lebih baru):

```
v24.x.x     <- harus 22 atau lebih
10.x.x      <- npm (ikut terpasang bersama Node.js)
git version 2.x.x
```

Jika muncul `command not found` atau `tidak dikenali`: tutup semua jendela terminal, buka lagi.
Jika masih gagal, program belum terpasang atau komputer perlu di-restart. Lihat bagian 10.

### 2.5 Perkenalkan dirimu ke Git (sekali seumur komputer)

Git mencatat **siapa** yang membuat setiap perubahan. Ganti nama dan email dengan milikmu
(pakai email yang sama dengan akun GitHub nanti):

```
git config --global user.name "Nama Kamu"
git config --global user.email "emailkamu@contoh.com"
git config --global init.defaultBranch main
```

Baris ketiga membuat cabang utama bernama `main` (bukan `master`).

---

## 3. Membuka proyek dan memahami isinya

1. **Ekstrak** file `nagare-fase-0.zip` ke folder yang mudah kamu ingat, misalnya
   `Documents/proyek/`. Hasilnya folder bernama `nagare`.
   Hindari folder yang sinkron dengan OneDrive atau iCloud karena `node_modules` nanti berisi
   ribuan file kecil dan bisa memperlambat sinkronisasi.
2. Buka VS Code, pilih **File > Open Folder** dan pilih folder `nagare`.
3. Buka terminal **di dalam VS Code**: menu **Terminal > New Terminal**. Terminal ini otomatis
   berada di folder proyek.

**Tur folder** (ini sama dengan PRD bagian 13):

```
nagare/
├─ docs/         dokumen belajar (yang sedang kamu baca)
├─ client/       kelak aplikasi React (Fase 6); sekarang kosong
└─ server/       tempat semua pekerjaan Fase 0 sampai 5
   ├─ playground/   enam skrip pelajaran
   ├─ challenge/    tantanganmu
   └─ src/          kode API sebenarnya; folder-folder kosong ini sudah disiapkan
```

Kenapa `src/` sudah dibagi ke `routes`, `controllers`, `services`, `models`, dan seterusnya?
Karena kita mengikuti prinsip PRD: **controller tipis (urusan HTTP), logika bisnis di service,
akses data di model**. Dengan begitu, nanti kode yang membesar tetap mudah ditemukan dan diuji.
Folder kosong diberi file `.gitkeep` karena Git tidak mau menyimpan folder yang benar-benar kosong.

File-file di akar proyek juga punya fungsi:

| File | Fungsinya |
| --- | --- |
| `.gitignore` | Daftar file yang **tidak** boleh masuk Git: `node_modules` (besar dan bisa dipasang ulang) dan `.env` (berisi rahasia seperti password database) |
| `.editorconfig` | Menyamakan aturan dasar penulisan (indentasi, akhir baris) di semua editor |
| `.vscode/extensions.json` | Rekomendasi ekstensi VS Code untuk proyek ini |
| `server/.env.example` | Contoh isi file rahasia, tanpa nilai rahasia sungguhan. **Contoh** boleh di Git; `.env` yang asli tidak |
| `client/.env.example` | Contoh variabel untuk client: hanya nilai **publik**, karena client tidak boleh memegang rahasia |
| `server/scripts/cek-rahasia.js` | Pemeriksa rahasia otomatis (dijelaskan di Pelajaran 6) |

---

## 4. Memahami `package.json` dan npm

Buka `server/package.json`. File ini adalah **kartu identitas proyek Node.js**.

```json
{
  "name": "nagare-server",
  "private": true,
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": { "belajar:modul": "node playground/01-halo-modul.js", ... },
  "devDependencies": { "eslint": "^9.0.0", ... }
}
```

| Bagian | Artinya |
| --- | --- |
| `"type": "module"` | Memberi tahu Node.js bahwa file `.js` memakai **ES Modules** (`import` dan `export`), gaya modern dan gaya yang dipakai di PRD |
| `"engines"` | Versi Node.js minimum yang dibutuhkan |
| `"scripts"` | Jalan pintas perintah. `npm run belajar:modul` sama dengan mengetik `node playground/01-halo-modul.js` |
| `"devDependencies"` | Paket yang hanya dibutuhkan saat **mengembangkan** (linter, formatter). Kelak ada juga `"dependencies"` untuk paket yang dibutuhkan server saat berjalan (Express, Mongoose) |
| `"^9.0.0"` | Versi: "boleh 9.x.x yang lebih baru, tapi jangan lompat ke 10". Angka berformat *mayor.minor.patch* |

**npm** (*Node Package Manager*) adalah toko sekaligus pengelola paket buatan orang lain.
Pasang sekarang. Di terminal VS Code:

```
cd server
npm install
```

Yang terjadi:

1. npm membaca `package.json`, mengunduh semua paket yang tercantum **beserta paket yang dibutuhkan
   paket itu**, lalu menaruhnya di folder baru `node_modules/`. Isinya bisa ribuan file; wajar.
2. npm membuat `package-lock.json`: catatan **versi persis** yang terpasang, supaya
   komputermu dan komputer orang lain mendapat hasil yang sama.

Aturan emas:

- `node_modules/` **tidak** di-commit (sudah ada di `.gitignore`); siapa pun bisa membuatnya ulang
  dengan `npm install`.
- `package-lock.json` **di-commit**.

---

## 5. Git: commit pertama dan GitHub

### 5.1 Tiga area di Git

Bayangkan mengirim paket:

1. **Working directory**: barang-barangmu di meja (file yang kamu edit).
2. **Staging area**: barang yang sudah kamu masukkan ke kardus dan siap dikirim (`git add`).
3. **Repository**: paket yang sudah dicatat resmi di buku pengiriman (`git commit`).

### 5.2 Langkah-langkahnya

Jalankan dari **folder akar** proyek (`nagare/`, bukan `server/`):

```
cd ..
git init
git status
```

`git init` membuat folder tersembunyi `.git` tempat Git menyimpan riwayat. `git status` menunjukkan
file yang belum dilacak. Pastikan `node_modules` **tidak** muncul di daftar; itu bukti `.gitignore`
bekerja.

```
git add .
git status
```

Sebelum commit, jalankan **pemeriksa rahasia** (penjelasannya ada di Pelajaran 6):

```
cd server
npm run cek:rahasia
cd ..
```

Jika hasilnya "Aman", lanjutkan:

```
git commit -m "chore: kerangka proyek Nagare dan bahan Fase 0"
```

- `git add .` memasukkan semua perubahan ke staging.
- `git commit -m "..."` menyimpan satu *snapshot* dengan pesan.

**Format pesan commit** yang kita pakai (*Conventional Commits*): `jenis: ringkasan singkat`.
Jenis yang umum: `feat` (fitur baru), `fix` (perbaikan), `docs` (dokumentasi), `chore` (urusan
rumah tangga), `test`, `refactor`. Pesan yang bagus menjawab "apa yang berubah dan kenapa".

Jika Windows menampilkan peringatan *"LF will be replaced by CRLF"*, abaikan: itu hanya soal
cara baris baru ditulis dan tidak berbahaya.

### 5.3 Menaruhnya di GitHub

1. Buat akun di <https://github.com> bila belum punya.
2. Klik **New repository**. Nama: `nagare`. Pilih **Public** (keputusan PRD: untuk portofolio dan
   fitur keamanan serta CI gratis). **Jangan** centang "Add a README" karena kita sudah punya.
3. GitHub menampilkan perintah. Intinya (ganti `USERNAME`):

```
git remote add origin https://github.com/USERNAME/nagare.git
git branch -M main
git push -u origin main
```

- `remote add origin` memberi nama `origin` pada alamat repositori di internet.
- `push` mengirim commit lokalmu ke sana.

**Soal login:** GitHub tidak menerima password biasa lewat terminal. Saat `push`, biasanya
muncul jendela browser untuk masuk (installer Git di Windows dan macOS sudah menyiapkannya).
Jika tidak, pasang *GitHub CLI* lalu jalankan `gh auth login`, atau buat *Personal Access Token*
di pengaturan akun GitHub dan pakai sebagai pengganti password.

> **Peringatan keamanan:** repositori publik bisa dibaca siapa pun. **Jangan pernah** commit
> password, token, atau isi `.env`. Itulah gunanya `.gitignore`. Bila terlanjur, ubah rahasianya
> di tempat asalnya (rotasi), karena menghapus commit saja tidak cukup. Penjelasan lengkapnya
> ada di Pelajaran 6.

### 5.4 Satu cabang per fase

Konvensi kita: setiap fase dikerjakan di **cabang** sendiri, lalu digabung lewat *pull request*.
Cabang itu seperti salinan paralel agar eksperimenmu tidak merusak `main`.

```
git switch -c fase-0
```

Kerjakan pelajaran dan tantangan di cabang ini; commit di bagian 7.

---

## 6. Enam pelajaran Node.js

Jalankan dari folder `server/`. **Aturan belajar:** untuk tiap pelajaran, (1) baca kodenya dulu,
(2) **tebak** hasilnya, (3) jalankan, (4) bandingkan, (5) kerjakan "COBA SENDIRI" di bagian bawah
file. Menebak sebelum menjalankan adalah bagian paling berguna.

### Pelajaran 1: ES Modules (`npm run belajar:modul`)

Server kita akan terdiri dari puluhan file. **Modul** adalah file yang menyimpan potongan kode
agar bisa dipakai file lain: `export` untuk membagikan, `import` untuk memakai. Tiga hal yang
sering membuat pemula tersandung:

- Di Node.js, impor path relatif **wajib berekstensi**: `./lib/sapa.js`, bukan `./lib/sapa`.
- Tanpa `"type": "module"`, `import` akan error.
- *Named export* diimpor dengan `{ }` dan nama persis; *default export* tanpa `{ }` dan namanya
  bebas.

### Pelajaran 2: Event loop (`npm run belajar:eventloop`)

Ini konsep paling penting di Node.js. Analogi restoran dengan **satu koki**:

- JavaScript hanya punya satu "koki" yang mengerjakan kode satu per satu.
- Pekerjaan lama (baca file, tanya database) diserahkan ke "pelayan di dapur belakang". Koki
  **tidak menunggu**, ia lanjut memasak.
- Saat pelayan selesai, hasilnya masuk antrean. Koki mengambilnya begitu tangannya kosong.
- Antrean VIP (`Promise.then`, `await`) selalu didahulukan sebelum antrean biasa (`setTimeout`).

Hasil yang benar urutannya 1, 2, 3, 4. Setelah itu skrip menyibukkan koki selama 500 ms
sehingga timer 100 ms **terlambat** dan itulah mengapa kode berat (perulangan raksasa) di server
akan membuat **semua pengguna** menunggu. Kalimat itu penting; ingat baik-baik.

### Pelajaran 3: Promise (`npm run belajar:promise`)

Promise adalah **surat janji**: "nanti kuberi hasilnya". Ia punya tiga keadaan (menunggu, berhasil,
gagal). Kamu akan melihat `.then`, `.catch`, `.finally`, dan inti pelajarannya:

- Tiga pekerjaan yang tidak saling bergantung, dikerjakan **berurutan** memakan 900 ms,
  **bersamaan** dengan `Promise.all` hanya 300 ms. Ini persis aturan "hilangkan waterfall" di
  PRD bagian 12.
- `Promise.all` langsung gagal jika satu gagal; `Promise.allSettled` menunggu semuanya.

### Pelajaran 4: async/await (`npm run belajar:async`)

`async/await` hanya cara menulis Promise agar terbaca seperti kode biasa. `await` menjeda **fungsi
itu saja**, bukan seluruh program. Kamu juga akan melihat `try/catch` untuk menangani error, dan
satu jebakan klasik: **`forEach` tidak menunggu `await`**. Gunakan `for...of` bila perlu menunggu.

### Pelajaran 5: Membaca file JSON (`npm run belajar:file`)

Keterampilan yang langsung dipakai di tantangan. Dua hal penting:

- Di ES Modules tidak ada `__dirname`, jadi lokasi file dihitung dari `import.meta.url`.
- Error dibedakan: file tidak ada (`ENOENT`), JSON rusak (`SyntaxError`), dan error tak terduga
  yang **dilempar lagi** (jangan disembunyikan).

### Pelajaran 6: Environment variable dan rahasia (`npm run belajar:env`)

**Kenapa pelajaran ini penting?** Sebentar lagi server kita memegang dua hal yang sangat
berharga: alamat database beserta passwordnya, dan kunci penanda tangan token login. Siapa pun
yang memegangnya bisa membaca semua data pengguna atau menyamar menjadi siapa saja. Karena itu
cara menyimpannya harus benar sejak hari pertama, bukan ditambal belakangan.

**Analogi:** kode program itu seperti **papan pengumuman**: siapa pun yang membuka repositori
bisa membacanya. Rahasia harus disimpan di **brankas** yang terpisah. Brankas itu bernama
*environment variable* (variabel lingkungan).

**Tiga aturan emas** (ini PRD bagian 9.2):

1. **Rahasia hanya hidup di server.** Di komputermu ia ada di berkas `.env`; di internet
   (produksi) diisi lewat dashboard hosting. Tidak pernah ada di kode, di Git, di log, atau di
   respons API.
2. **Client (React) tidak memegang rahasia apa pun.** Kenapa? Karena browser **mengunduh seluruh
   kode client** ke komputer penggunanya. Siapa pun bisa menekan F12 dan membacanya. Variabel
   berawalan `VITE_` ikut ditanam ke kode itu, jadi anggap isinya **publik**: boleh alamat API,
   tidak boleh password. Client juga tidak pernah terhubung langsung ke database; semuanya
   lewat API server.
3. **Periksa saat program mulai, dan jangan pernah mencetak nilainya.** Jika konfigurasi salah,
   program langsung berhenti dengan pesan yang menyebut **nama** variabel (bukan nilainya).
   Itu disebut *fail fast*: lebih baik menolak berjalan daripada jalan setengah-setengah lalu
   rusak di tengah.

**Cara kerjanya**

| Istilah | Artinya |
| --- | --- |
| `.env` | Berkas teks sederhana, satu baris `NAMA=nilai`. Berisi rahasia asli. **Tidak di-commit** |
| `.env.example` | Contoh tanpa rahasia sungguhan, supaya orang lain tahu variabel apa yang dibutuhkan. **Di-commit** |
| `process.env` | Objek di Node.js berisi semua variabel. Nilainya **selalu string** |
| `node --env-file=.env` | Meminta Node.js memuat isi `.env` ke `process.env` sebelum program mulai |
| Produksi | Tidak ada berkas `.env` di internet; nilainya diisi langsung di dashboard hosting |

**Langkah-langkah** (dari folder `server/`):

1. Salin berkas contoh menjadi `.env`:
   - macOS, Linux, atau Git Bash: `cp .env.example .env`
   - Windows PowerShell: `Copy-Item .env.example .env`
   - Atau di VS Code: klik kanan `.env.example`, Copy, Paste, lalu ganti nama menjadi `.env`.
2. Buat nilai acak untuk `JWT_SECRET`:
   `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`
   lalu salin hasilnya.
3. Buka `.env`, tempel hasilnya setelah `JWT_SECRET=` (tanpa spasi dan tanpa tanda kutip).
4. Jalankan `npm run belajar:env`.
5. Dari folder akar, jalankan `git status`. Berkas `.env` **tidak boleh muncul**. Bila muncul,
   berarti `.gitignore` tidak bekerja; jangan commit dulu dan kabari aku.

**Yang akan kamu lihat.** Sebelum `JWT_SECRET` diisi, program menolak berjalan dengan pesan
"Variabel JWT_SECRET wajib diisi". Itu bukan bug, itu perlindungan (*fail fast*). Setelah
diisi, kamu melihat konfigurasi valid dengan `jwtSecret` ditampilkan hanya sebagai "terpasang",
tidak pernah nilainya. Di bagian akhir, kamu melihat cara **menyamarkan password** dari pesan
error (karena kegagalan koneksi database sering menyertakan alamat lengkap beserta passwordnya).

**Kalau rahasia terlanjur bocor** (misalnya `.env` ter-commit lalu di-push): menghapus commit
**tidak cukup**, karena salinannya mungkin sudah dilihat atau diunduh orang. Urutannya:
(1) **ganti rahasianya** di tempat asalnya (ubah password database, buat `JWT_SECRET` baru),
(2) baru urus riwayat Git. Menganggap rahasia yang bocor sebagai "sudah tidak rahasia" adalah
sikap yang benar.

**Pemeriksa rahasia otomatis.** Jalankan sebelum commit:

```
npm run cek:rahasia
```

Skrip `server/scripts/cek-rahasia.js` memeriksa berkas yang akan masuk Git dan gagal bila
menemukan: berkas `.env` asli yang ikut terlacak, nama variabel `VITE_` yang memuat kata
SECRET, TOKEN, PASSWORD, PRIVATE, atau MONGO, serta pola yang sering bocor (alamat database
berpassword, kunci privat, token GitHub, kunci akses AWS). Ini jaring pengaman dasar, bukan
pengganti kehati-hatian. Di Fase 5 kita memasangnya ke CI. Coba baca kodenya: ini latihan
bagus untuk membaca program nyata.

**Setelah keenam pelajaran:** isi `docs/CATATAN-BELAJAR.md` dengan kata-katamu sendiri.

---

## 7. Tantangan: urutkan daftar tugas

Sekarang giliranmu. Ini program kecil yang mirip fitur nyata Nagare: menyusun tugas berdasarkan
kepentingannya.

**Berkas:** `server/challenge/urutkan-tugas.js` (di sana ada kerangka dengan `TODO`).
Datanya `server/challenge/data/tugas.json` (12 tugas).

**Tugasmu:** lengkapi fungsi `urutkanTugas(daftar)` dengan aturan ini, dari yang terpenting:

1. Tugas **belum selesai** lebih dulu daripada yang sudah selesai.
2. Lalu **prioritas**: mendesak, tinggi, sedang, rendah.
3. Lalu **tenggat terdekat**. Tugas tanpa tenggat (`null`) di bagian akhir kelompoknya.
4. Jika masih sama, **judul sesuai abjad** (huruf besar dan kecil dianggap sama).
5. **Jangan mengubah array asli**; kembalikan array baru.

**Cara memeriksa:**

```
npm run tantangan:tes    # tes otomatis; awalnya gagal, targetnya semua lulus
npm run tantangan        # menampilkan tabel hasil urutanmu
```

Awalnya kamu akan melihat banyak tes gagal (`fail 8`). Itu **bukan masalah**, itu titik awal.
Mengerjakan sesuatu sampai tes lulus adalah cara kerja developer sungguhan.

**Cara mengerjakannya** (pecah masalah besar menjadi kecil):

1. Kerjakan aturan 1 saja, jalankan tes, lihat berapa yang lulus.
2. Tambahkan aturan 2, jalankan lagi. Dan seterusnya.
3. Baca pesan tes yang gagal dengan teliti; pesannya menyebut apa yang diharapkan dan apa yang
   kamu hasilkan.

**Petunjuk bertahap** (buka satu per satu, hanya jika benar-benar buntu):

1. `Array.sort` menerima fungsi pembanding `(a, b) => angka`. Negatif berarti `a` lebih dulu,
   positif berarti `b` lebih dulu, nol berarti sama.
2. Prioritas berupa kata. Ubah menjadi angka agar bisa dibandingkan, misalnya lewat objek
   `{ mendesak: 0, tinggi: 1, ... }`.
3. Untuk beberapa kriteria, periksa satu per satu: jika kriteria pertama membedakan keduanya,
   kembalikan hasilnya saat itu juga; jika sama, lanjut ke kriteria berikutnya.
4. `null` perlu penanganan khusus sebelum membandingkan tanggal. Untuk judul, lihat
   `localeCompare` dengan opsi `sensitivity: 'base'`.

**Yang kutunggu darimu:** tempelkan ke chat isi `urutkan-tugas.js` buatanmu beserta hasil
`npm run tantangan:tes`. Aku akan meninjaunya seperti *code review* sungguhan: bukan hanya
benar atau salah, tapi juga keterbacaan dan alternatifnya.

**Saat selesai, simpan ke Git:**

```
git add .
git commit -m "feat: selesaikan tantangan urutkan tugas"
git push -u origin fase-0
```

Lalu di GitHub akan muncul tombol **Compare & pull request**. Buat *pull request* dari `fase-0`
ke `main`, baca ringkasannya, lalu **Merge**. Begitulah alur satu fase selesai.

---

## 8. Merapikan kode (linter dan formatter)

Dua alat yang sudah terdaftar di `devDependencies`:

- **ESLint** adalah *linter*: menunjuk kemungkinan kesalahan (variabel tak terpakai, dll.).
- **Prettier** adalah *formatter*: merapikan tampilan kode (kutip, spasi, titik koma) otomatis
  sehingga tim tidak berdebat soal gaya.

Dari folder `server/`:

```
npm run lint      # periksa
npm run format    # rapikan otomatis
```

Jalankan keduanya sebelum commit. Jika `lint` mengeluh tentang kodemu, baca pesannya; biasanya
menunjuk baris dan alasannya.

---

## 9. Cek paham dan daftar selesai

### Cek paham: jawab untukku di chat dengan kata-katamu

1. Apa bedanya menjalankan JavaScript di browser dan di Node.js?
2. Kenapa `package-lock.json` di-commit, tapi `node_modules` tidak?
3. Apa fungsi `"type": "module"`, dan apa yang terjadi bila dihapus?
4. Dengan analogi koki, jelaskan kenapa `setTimeout(fn, 0)` tidak berjalan seketika.
5. Kenapa menghitung angka dalam perulangan 5 detik di server berbahaya bagi pengguna lain?
6. Kapan memakai `Promise.all`, dan kapan `await` berurutan?
7. Kenapa `forEach(async ...)` berbahaya jika kamu perlu menunggu hasilnya?
8. Kenapa file `.env` tidak boleh masuk Git?
9. Kenapa variabel `VITE_` tidak boleh berisi password database, padahal ia "hanya" variabel?
10. Jika `.env` terlanjur ter-commit dan di-push ke repositori publik, apa dua langkah yang kamu
    lakukan, dan urutannya bagaimana?

### Daftar selesai (Fase 0 tuntas bila semuanya ✓)

- [ ] `node -v` menunjukkan 22 atau lebih, `npm -v` dan `git --version` jalan
- [ ] Proyek terbuka di VS Code dan `npm install` berhasil
- [ ] Keenam pelajaran sudah kamu tebak, jalankan, dan coba modifikasi
- [ ] `.env` dibuat dari `.env.example`, `JWT_SECRET` terisi nilai acak, dan `git status` tidak menampilkan `.env`
- [ ] `npm run cek:rahasia` menyatakan aman
- [ ] `docs/CATATAN-BELAJAR.md` terisi
- [ ] `npm run tantangan:tes` lulus semua
- [ ] `npm run lint` bersih
- [ ] Repositori ada di GitHub dan pull request `fase-0` sudah di-merge
- [ ] Sepuluh pertanyaan cek paham sudah kamu jawab di chat

---

## 10. Kalau ada yang error

| Gejala | Penyebab dan solusi |
| --- | --- |
| `node: command not found` atau "tidak dikenali" | Terminal dibuka sebelum pemasangan selesai. Tutup semua terminal, buka lagi. Bila masih gagal, restart komputer atau pasang ulang Node.js |
| Windows: `npm.ps1 cannot be loaded because running scripts is disabled` | PowerShell menolak menjalankan skrip. Buka PowerShell, jalankan `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, setujui, lalu coba lagi. Atau pakai Git Bash |
| `Cannot use import statement outside a module` | Kamu menjalankan dari folder yang salah atau `"type": "module"` terhapus. Pastikan perintah dijalankan di `server/` |
| `ERR_MODULE_NOT_FOUND` | Lupa menulis `.js` pada path import, atau salah ketik nama file |
| `ENOENT: no such file or directory` | Path salah atau program dijalankan dari folder yang tak diduga. Cek dengan `pwd` |
| `npm install` lama atau gagal dengan error jaringan | Periksa koneksi, lalu ulangi. Bila di belakang proxy kantor atau kampus, minta pengaturan proxy ke admin |
| `fatal: not a git repository` | Kamu belum menjalankan `git init`, atau berada di folder yang salah |
| `node: .env: not found` | Berkas `.env` belum dibuat. Salin dari `.env.example` (langkah 1 Pelajaran 6) |
| `Konfigurasi tidak valid: Variabel ... wajib diisi` | Bukan bug, itu pelindung. Isi variabel yang disebut di dalam `.env` |
| `.env` muncul di `git status` | `.gitignore` tidak terbaca, atau berkas sudah terlanjur dilacak. Jalankan `git rm --cached server/.env`. Jika sudah pernah di-commit atau di-push, ganti (rotasi) rahasianya |
| `PEMERIKSAAN RAHASIA GAGAL` | Baca daftar di bawahnya: ia menyebut berkas dan jenis masalahnya. Perbaiki lalu jalankan lagi. Jangan "mengakali" pemeriksanya |
| `git push` ditolak atau meminta password | GitHub tidak menerima password biasa. Pakai login browser, `gh auth login`, atau Personal Access Token (bagian 5.3) |
| `Author identity unknown` saat commit | Belum mengatur `user.name` dan `user.email` (bagian 2.5) |
| Tes gagal terus padahal kodemu terasa benar | Baca baris `expected` dan `actual` di pesan tes; bandingkan dengan teliti. Tulis `console.log` di dalam fungsimu untuk melihat nilai sebenarnya |

Jika buntu lebih dari 30 menit: salin **pesan error lengkap** (bukan hanya "tidak jalan"),
sebutkan sistem operasimu dan perintah yang kamu ketik, lalu kirim ke aku.

---

## Apa selanjutnya: Fase 1 (Express dasar)

Di Fase 1 kita membuat server HTTP pertama: routing, middleware, REST, status code, dan CRUD tugas
yang disimpan di memori. Semua konsep async dari fase ini akan langsung terpakai. Selesaikan
daftar di atas dan kabari aku.
