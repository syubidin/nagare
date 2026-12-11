# client

Folder ini masih kosong dan itu disengaja.
Aplikasi React (Vite) baru kita buat di **Fase 6**. Dengan menyiapkan folder dari sekarang,
struktur proyek sudah sama persis dengan yang tertulis di PRD bagian 13.

## Aturan rahasia untuk client (PRD 9.2 dan 4.10)

- Client **tidak memegang rahasia apa pun**. Semua yang dikirim ke browser bisa dibaca penggunanya.
- Variabel berawalan `VITE_` ditanam ke dalam kode saat build, jadi anggap **publik**.
- Dilarang memakai nama `VITE_` yang mengandung SECRET, TOKEN, PASSWORD, PRIVATE, atau MONGO.
- Client tidak pernah terhubung langsung ke database; semuanya lewat API server.
