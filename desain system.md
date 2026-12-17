# Desain UI/UX Portfolio — Liquid Glass System (Next.js + Vercel)

Dokumen ini menjadi acuan visual, sistem desain, komponen, dan interaksi untuk website portofolio lulusan **Sistem Informasi** dengan pendekatan **Liquid Glass** menggunakan library `@zakisheriff/liquid-glass` di atas **Next.js (App Router)** yang di-hosting di **Vercel**, mendukung mode **Gelap & Terang**, serta responsif untuk **Desktop & Mobile**.

---

## 1. Konsep & Filosofi Visual & Library UI

- **Library Komponen Utama:** `@zakisheriff/liquid-glass` (berbasis React/Next.js, sekitar 32 KB Gzipped, lisensi MIT, dilengkapi `@zakisheriff/liquid-glass/styles.css`).
- **Karakter Visual:** Efek kaca cair bergaya *liquid glass* yang membutuhkan lapisan latar di baliknya (*ambient gradient*, *blurred glow*, atau konten yang sedang di-*scroll*) agar refraksi dan transparansinya terlihat hidup—hindari meletakkan elemen kaca di atas latar datar polos.
- **Keselarasan Tema (`data-theme`):** Library ini mendukung sinkronisasi tema melalui atribut `data-theme="light" | "dark"` pada elemen root/container yang diselaraskan dengan `next-themes` agar tidak terjadi *hydration flash* dan transisi gelap/terang berjalan mulus.
- **Responsivitas & Fallback Perangkat:** Dirancang *mobile-first* dengan dukungan *fallback* otomatis pada perangkat/browser lama yang tidak mendukung efek lensa penuh, serta menghormati preferensi `prefers-reduced-motion`.

---

## 2. Sistem Warna & Backdrop Kontras

Agar efek *liquid glass* terbaca jelas sekaligus menjaga tampilan tetap simpel dan *minim slop*, gunakan palet netral dengan satu aksen utama serta lapisan *ambient backdrop* di belakang komponen kaca.

### A. Dark Mode (`data-theme="dark"` — Default)
| Token | Nilai | Penggunaan |
|---|---|---|
| `--bg-base` | `#0B0F1A` | Background dasar halaman |
| `--bg-ambient-1` | `rgba(99, 102, 241, 0.22)` | *Ambient glow* Indigo di balik panel kaca |
| `--bg-ambient-2` | `rgba(56, 189, 248, 0.16)` | *Ambient glow* Sky/Cyan di balik panel kaca |
| `--text-primary` | `#F8FAFC` | Heading, nama lengkap, dan judul utama |
| `--text-secondary` | `#94A3B8` | Bio, deskripsi proyek, dan metadata |
| `--accent-primary` | `#818CF8` | Aksen utama, tombol *tinted*, dan fokus aktif |

### B. Light Mode (`data-theme="light"`)
| Token | Nilai | Penggunaan |
|---|---|---|
| `--bg-base` | `#F4F6FB` | Background dasar halaman |
| `--bg-ambient-1` | `rgba(99, 102, 241, 0.14)` | *Ambient glow* Indigo lembut agar kaca tetap bertekstur |
| `--bg-ambient-2` | `rgba(56, 189, 248, 0.14)` | *Ambient glow* Sky/Cyan lembut |
| `--text-primary` | `#0F172A` | Heading, nama lengkap, dan judul utama |
| `--text-secondary` | `#475569` | Bio, deskripsi proyek, dan metadata |
| `--accent-primary` | `#4F46E5` | Aksen utama, tombol *tinted*, dan fokus aktif |

---

## 3. Mapping Komponen `@zakisheriff/liquid-glass`

Gunakan komponen bawaan library secara konsisten agar tampilan seragam di seluruh halaman publik maupun panel `/admin`:

1. **`GlassCard`:** Untuk kartu profil, kartu *featured project*, daftar repositori GitHub, kartu sertifikasi, dan panel ringkasan CV.
2. **`GlassButton`:** Tombol aksi utama & sekunder (`variant: glass | clear | tinted | filled`, serta opsi `destructive`, `tint`, `size`, dan `icon`)—misalnya untuk *Lihat Project*, *Download CV*, *Simpan Perubahan*, atau *Kirim Pesan*.
3. **`GlassNav`:** Navigasi tab / *bottom bar* untuk perpindahan cepat antar bagian atau akses cepat di layar mobile.
4. **`GlassSegmented`:** Kontrol filter kategori project & sertifikasi (misalnya `Semua`, `Data & ML`, `Web Dev`) atau switcher tab ringkas.
5. **`GlassSwitch`:** Toggle interaktif untuk pengaturan tema gelap/terang atau opsi filter/pengaturan di panel admin.
6. **`GlassInput`:** Kolom pencarian project/sertifikat (`type="search"`) serta input teks pada *Contact Form* dan form `/admin`.
7. **`GlassSheet`:** *Bottom sheet* atau modal kaca untuk *preview* CV (PDF), *preview* bukti sertifikat, detail cepat, maupun form *upload*/edit di area admin.
8. **`GlassSlider`:** Kontrol rentang interaktif opsional (misalnya pada *playground* visual atau pengaturan skala/filter bila diperlukan).

> **Catatan Next.js:** Import `@zakisheriff/liquid-glass/styles.css` satu kali di `app/layout.tsx`, dan tambahkan `'use client'` pada komponen yang memegang state interaktif.

---

## 4. Tipografi

- **Font Utama (UI & Heading):** `Inter` atau `Plus Jakarta Sans` via `next/font/google`.
- **Font Monospace (Tech Stack, Stars, Metadata):** `JetBrains Mono` via `next/font/google`.

| Elemen | Desktop | Mobile | Weight |
|---|---|---|---|
| Hero Headline | `48px - 56px` | `32px - 36px` | Bold (`700`) |
| Section Title | `28px - 32px` | `24px` | SemiBold (`600`) |
| Card Title | `18px - 20px` | `16px - 18px` | SemiBold (`600`) |
| Body Text | `15px - 16px` | `14px - 15px` | Regular (`400`) |
| Badge / Meta | `12px - 13px` | `12px` | Medium (`500`) |

---

## 5. Struktur Layout (Desktop vs Mobile)

### A. Desktop Layout (`>= 1024px`)
- **Top Glass Bar:** Navigasi bagian (`Beranda`, `Tentang & Profil`, `Proyek`, `Sertifikasi`, `CV`, `Kontak`), *language switcher* (`ID | EN`), dan toggle *Dark/Light Mode* (`GlassSwitch` / `GlassButton`).
- **Hero & Profil Profesional (2 Kolom):**
  - Kiri: Nama lengkap, *headline*, bio singkat (dalam bahasa aktif `ID`/`EN`), *social connectors* (WhatsApp, Instagram, LinkedIn, GitHub, Email), serta `GlassButton` untuk *Lihat Proyek* dan *Unduh CV*.
  - Kanan: Foto profil profesional berbingkai kaca (`GlassCard` / `next/image`) dan ringkasan statistik/sorotan.
- **Konten Grid:**
  - *Featured Projects & GitHub Sync* menggunakan `GlassSegmented` + `GlassInput` untuk filter/pencarian, dan `GlassCard` untuk tiap repositori/studi kasus.
  - *Sertifikasi & CV* menggunakan `GlassCard` dengan pemicu `GlassSheet` untuk *preview* dokumen langsung di halaman.

### B. Mobile Layout (`< 768px`)
- **Top Bar:** Judul/logo ringkas, *language switcher* (`ID | EN`), dan toggle *Dark/Light Mode*.
- **Bottom Floating Navigation (`GlassNav`):** Bar navigasi bawah berbasis kaca agar mudah dijangkau satu tangan di smartphone.
- **Alur Vertikal & Sheet:** Tata letak vertikal rapi dengan `GlassSheet` untuk membuka *preview* sertifikat/CV atau menu tambahan tanpa memenuhi layar.

---

## 6. Animasi & Mikro-Interaksi

- **Ambient Background Drift:** Cahaya gradien di balik lapisan kaca bergerak pelan (`15s - 25s`) agar efek refraksi kaca terus bervariasi.
- **Scroll Reveal & Hover:** Transisi kemunculan kartu dan interaksi tombol menggunakan **Framer Motion** secara halus (`60fps`), dipadukan respons sentuh/klik bawaan komponen kaca.
- **Theme & Language Switch:** Pergantian tema (`dark`/`light`) dan bahasa (`ID`/`EN`) terasa mulus tanpa kedipan layar.
- **Reduced Motion:** Seluruh animasi dekoratif wajib menghormati `prefers-reduced-motion`.

---

## 7. Checklist Kesiapan Teknis (Vercel)

- Instalasi paket: `npm i @zakisheriff/liquid-glass` beserta `framer-motion` dan `lucide-react`.
- Stylesheet `@zakisheriff/liquid-glass/styles.css` dimuat di `app/layout.tsx`.
- Sinkronisasi atribut `data-theme` dengan `next-themes` dan *fallback* preferensi sistem.
- Seluruh gambar menggunakan `next/image` dengan domain Vercel Blob / GitHub / aset lokal yang diizinkan di `next.config`.