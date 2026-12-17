# Product Requirements Document (PRD) — Personal Portfolio Website

**Target Pengguna:** Rekruter, HRD, Tech Lead, Klien, dan Komunitas Developer.  
**Pemilik Produk:** Lulusan Sistem Informasi (Focus: Data Science / Analytics & Web Development).  
**Platform Hosting:** Vercel (Serverless Architecture).  
**Acuan Desain:** `desain.md` (*Liquid Glass System*, Dark/Light Mode, Mobile & Desktop Responsive).  
**Bahasa Default:** Bahasa Indonesia (`id`), dengan fitur *language switcher* ke Bahasa Inggris (`en`).

---

## 1. Tujuan Produk
Membangun website portofolio profesional berbasis web modern yang tidak hanya menampilkan profil, riwayat CV, sertifikasi, dan repositori GitHub secara dinamis, tetapi juga menunjukkan kompetensi teknis lulusan **Sistem Informasi** dalam merancang arsitektur *full-stack serverless*, manajemen data, keamanan upload file, dan desain UI/UX yang responsif serta cepat.

---

## 2. Arsitektur Teknis (Vercel-First)

| Komponen | Teknologi yang Direkomendasikan | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) + TypeScript | Terintegrasi penuh dengan Vercel, mendukung Server Components & ISR. |
| **Styling & Animasi** | Tailwind CSS + Framer Motion + `lucide-react` | Ringan, konsisten dengan konsep *Liquid Glass* (`desain.md`), mendukung *reduced motion*. |
| **Theme & i18n** | `next-themes` + `next-intl` (atau Context ID/EN ringan) | Bebas *hydration flash* saat reload; default `id` dengan switch ke `en`. |
| **Database Serverless** | Vercel Postgres / Supabase / Neon (PostgreSQL) | Menyimpan metadata profil, daftar sertifikasi, URL CV, studi kasus, dan *pinned projects*. |
| **File Storage** | **Vercel Blob** | Menyimpan file upload (Foto Profil, CV PDF, Gambar/PDF Sertifikat) secara permanen di cloud. |
| **Autentikasi Admin** | NextAuth / Auth.js atau Session Cookie terenkripsi (`jose`) | Melindungi route `/admin` menggunakan *environment variables*. |
| **Integrasi Eksternal** | GitHub REST API + Resend / Formspree | Sinkronisasi repo GitHub otomatis & pengiriman pesan dari *Contact Form*. |

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### A. Halaman Publik (Pengunjung)
1. **Profil Profesional & Hero Section**
   - Menampilkan **foto profil profesional** (dapat diperbarui dari admin), **nama lengkap**, *headline* singkat, dan bio/deskripsi diri.
   - Tombol aksi utama (*CTA*): **Lihat Project** dan **Download CV (PDF)**.
   - **Social Connectors:** Ikon & link aktif ke **WhatsApp**, **Instagram**, **LinkedIn**, **GitHub**, dan **Email**.
2. **Switch Bahasa (ID / EN) & Tema (Dark / Light)**
   - Default tampilan awal menggunakan **Bahasa Indonesia** dan **Dark Mode**.
   - Tombol toggle bahasa (`ID | EN`) dan tema tersedia jelas di navbar (desktop) dan top bar (mobile).
3. **GitHub Live Sync & Filter Project**
   - Menarik daftar repositori publik dari GitHub REST API secara otomatis (judul, deskripsi, bahasa utama, *stars*, *forks*, dan link repo).
   - Mendukung **caching ISR** (`revalidate: 3600`) dan *fallback* data cadangan jika GitHub API sedang *rate-limit* atau gangguan.
   - **Filter & Search:** Pengunjung dapat memfilter project berdasarkan kategori (`Semua`, `Data & ML`, `Web Dev`) atau mencari kata kunci.
4. **Featured Projects & Case Study View**
   - Project unggulan (misalnya skripsi/proyek akhir, *data pipeline*, atau aplikasi web utama) di-highlight di bagian atas.
   - Setiap project unggulan memiliki halaman detail **Case Study** (`/projects/[slug]`) dengan struktur: *Latar Belakang Masalah → Data/Arsitektur → Metode & Tech Stack → Hasil & Evaluasi → Link Repo/Demo*.
5. **Hub CV & Sertifikasi**
   - Menampilkan daftar sertifikasi (nama, penerbit, tahun terbit, kategori) dalam kartu *Liquid Glass*.
   - Fitur **Modal Preview** untuk melihat bukti sertifikat (gambar/PDF) dan CV langsung di layar tanpa harus berpindah tab, dilengkapi tombol **Download**.
6. **Contact Form Langsung**
   - Form kirim pesan (Nama, Email, Subjek, Pesan) yang terhubung ke email pemilik melalui **Resend** atau **Formspree**.
   - Dilengkapi validasi input dan notifikasi status pengiriman (*sukses/gagal*).

### B. Panel Admin (Route Terproteksi: `/admin`)
1. **Autentikasi & Logout:** Hanya dapat diakses oleh pemilik menggunakan kredensial aman dari *environment variables*.
2. **Manajemen Profil & Social Links:** Form untuk memperbarui foto profil, nama lengkap, *headline*, bio (`ID` & `EN`), serta link WhatsApp, Instagram, LinkedIn, GitHub, dan Email.
3. **Upload & Manajemen CV:** Upload file CV terbaru (PDF) ke **Vercel Blob** dan otomatis mengganti tautan *Download CV* di halaman publik.
4. **Upload & Manajemen Sertifikasi:** Tambah, edit, dan hapus data sertifikasi beserta upload file bukti (PDF/PNG/JPG/WEBP) ke **Vercel Blob**.
5. **Manajemen Featured Projects & Case Study:** Mengatur repo mana yang di-*pin* sebagai unggulan dan menulis ringkasan studi kasus dalam versi `ID` dan `EN`.

---

## 4. Batasan Sistem, Keamanan & Performa (Non-Functional Requirements)

1. **Validasi Upload File:**
   - Tipe file yang diizinkan hanya: `PDF` (CV & sertifikat) serta `PNG`, `JPG`, `JPEG`, `WEBP` (foto profil & sertifikat).
   - Ukuran maksimal file: **5 MB per file** untuk menjaga kuota Vercel Blob dan kecepatan loading.
   - Upload hanya diproses di server (*Server Actions / Route Handlers*) setelah sesi admin terverifikasi.
2. **Keamanan & Proteksi:**
   - Tidak ada kredensial, API Key, atau token GitHub yang diekspos ke *client-side* (`NEXT_PUBLIC_` hanya untuk data publik non-sensitif).
   - Validasi input form dan sanitasi data pada *Contact Form* serta form admin menggunakan `zod`.
   - Penerapan *rate limiting* sederhana pada endpoint *Contact Form* untuk mencegah spam.
3. **Performa & Pengalaman Pengguna:**
   - **Mobile-first & Responsif:** Navigasi desktop menggunakan *floating glass navbar*, sedangkan mobile menggunakan *top bar* ringkas + *bottom floating bar*.
   - **Optimasi Visual:** Efek `backdrop-filter: blur` dijaga agar tetap mulus (`60fps`) di perangkat mobile kelas menengah dan menghormati pengaturan `prefers-reduced-motion`.
   - **Optimasi Aset:** Wajib menggunakan `next/image` dan `next/font/google`.
4. **SEO & Shareability:**
   - Metadata dinamis (title, description, *Open Graph image*) untuk halaman utama dan setiap halaman *Case Study* agar tampilan pratinjau link di WhatsApp dan LinkedIn terlihat rapi.

---

## 5. Daftar Environment Variables (Vercel)
```env
# GitHub Sync
GITHUB_USERNAME=
GITHUB_TOKEN=

# Database (Vercel Postgres / Supabase / Neon)
DATABASE_URL=

# Vercel Blob Storage
BLOB_READ_WRITE_TOKEN=

# Admin Authentication
ADMIN_USERNAME=
ADMIN_PASSWORD_HASH=
AUTH_SECRET=

# Contact Form (contoh: Resend)
RESEND_API_KEY=
CONTACT_RECEIVER_EMAIL=
```

---

## 6. Rencana Tahapan Pengerjaan (Milestones)
1. **Tahap 1 — Setup & UI Foundation:** Inisialisasi Next.js, Tailwind, sistem tema (`Dark/Light`), sistem bahasa (`ID/EN`), dan komponen *Liquid Glass* sesuai `desain.md`.
2. **Tahap 2 — Halaman Publik & GitHub Sync:** Implementasi Hero/Profil, Social Connectors, GitHub API + ISR caching, Filter/Search Project, dan halaman *Case Study*.
3. **Tahap 3 — Database, Vercel Blob & Admin Dashboard:** Integrasi PostgreSQL & Vercel Blob, proteksi route `/admin`, serta fitur upload CV, sertifikat, dan edit profil.
4. **Tahap 4 — Contact Form, SEO & Deploy Vercel:** Integrasi email, metadata Open Graph, uji performa mobile/desktop, dan *deployment* ke Vercel.