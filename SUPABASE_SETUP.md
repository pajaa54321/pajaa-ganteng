# Menyiapkan sinkronisasi dan akun pemilik

Situs tetap berjalan tanpa backend. Tanpa konfigurasi, tugas dan hasil tersimpan di browser pada perangkat tersebut. Supabase mengaktifkan sinkronisasi lintas perangkat dan bank soal yang hanya dapat ditambah akun pemilik.

## Buat proyek dan pasang skema

1. Buat proyek gratis di [Supabase](https://supabase.com/dashboard/projects). Simpan kata sandi database di password manager; kata sandi itu tidak dipakai di website.
2. Buka **SQL Editor**, tempel seluruh isi `supabase-setup.sql`, lalu jalankan.
3. Buka **Project Settings → API Keys**. Salin **Project URL** dan **Publishable key** (`sb_publishable_...`). Legacy `anon` key juga dapat dipakai.
4. Isi `url` dan `anonKey` dalam `supabase-config.js`. Dua nilai tersebut memang boleh ada di halaman publik; jangan masukkan `service_role` atau secret key.
5. Di Supabase **Authentication → URL Configuration**, isi Site URL dengan `https://pajaa54321.github.io/pajaa-ganteng/` dan tambahkan URL yang sama ke Redirect URLs.
6. Buka situs, pilih **Evania → Buat akun**, lalu konfirmasi email. Masuk ke **SQL Editor** dan jalankan perintah promosi di bagian akhir `supabase-setup.sql` setelah mengganti `EMAIL_EVANIA_DI_SINI` dengan email akun tersebut.
7. Muat ulang situs. Tombol **Tambah soal** hanya muncul pada sesi akun yang tercatat di `app_admins`. Kebijakan RLS di database juga memblokir penulisan dari akun lain.

Sesudah `supabase-config.js` diisi, unggah perubahan dan tunggu GitHub Pages selesai menerbitkan situs. Soal yang dibuat dari akun pemilik akan dapat dibaca pengunjung; progres belajar setiap akun tetap terpisah.
