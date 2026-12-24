# Catatan belajarku

Tulis dengan kata-katamu sendiri. Menjelaskan ulang adalah cara tercepat untuk tahu apa yang
sebenarnya sudah dipahami.

## Pelajaran 1: ES Modules
- Yang kupahami: modul adalah tempat pembagian file agar satu tugas bisa dipakai berulang kali (reusable) di keseluruhan project, import ada dua named import (harus dimasukkan ke kurung kurawal ketika dipanggil) dan default import (tidak harus dimasukkan ke kurung kurawal ketika dipanggil), cara memanggil suatu modul adalah dengan menuliskan export dan memanggil nama nama function yang akan digunakan beserta path yang sesuai (biasanya di lib/)
- Yang masih bingung: kenapa kalau di kebanyakan tutorial react importnya tidak harus menyertakan tipenya, contoh: lib/sapa tanpa .js? (jawaban: karena React umumnya menggunakan bundler seperti Vite/Next.js, jadi gak perlu cantumin ekstensi file, karena bundlernya otomatis mencarikan file yang cocok berdasarkan daftar ekstensi prioritas)

## Pelajaran 2: Event loop
- Tebakanku sebelum menjalankan: akan di print sesuai dengan tingkat prioritas jadi 1, 3, 4, 2
- Hasil sebenarnya dan kenapa: ternyata di print 1,2,3,4 karena jalur utama dikerjakan dahulu sampai selesai 1,2 lalu baru ke Promise.then dan terakhir setTimeout

## Pelajaran 3 dan 4: Promise dan async/await
- Bedanya berurutan dan bersamaan: kalau berurutan (waterfall) semua ekseskusi dijalankan satu persatu sampai selesai, kalau bersamaan (Promise.all) eksekusi dilakukan bersamaan 
- Jebakan forEach, dengan kata-kataku: forEach tidak akan menunggu await dan akan langsung mengeksekusi baris berdasarkan prioritas tugas yang ada di dalamnya, jadi sebaiknya kalau mau menggunakan await, gunakan for...of

## Pelajaran 5: Membaca file
- Kenapa tidak cukup menulis path relatif saja: karena kalau cuma menulis path relatif programnya bakalan error kalau dijalanin di luar folder server

## Pelajaran 6: Environment variable dan rahasia
- Kenapa rahasia hanya boleh di server: karena dapat diakses oleh publik dan nantinya bisa di salah gunakan
- Kenapa VITE_ itu publik: karena kode nya frontend dijalankan langsung di browser user makanya nilainya akan dibundle dan bisa dilihat siapa saja
- Apa itu fail fast: prinsip pemrograman yang merancang agar sistem langsung berhenti dan melaporkan kesalahan detik itu saat menemukan kondisi yang tidak valid

## Tantangan
- Bagian tersulit: memahami await/async agak sulit karena konsepnya cukup mendalam
- Cara aku memecahkannya: memahamai penggunaan function per blok dan per definisinya lalu mencobanya satu satu melihat tiap tiap hasilnya
