# EcoKarawang — Frontend

Frontend untuk prototipe platform Bank Sampah EcoKarawang. Website ini menyatukan halaman publik, simulasi alur masuk, dashboard nasabah, panel administrator, serta halaman intelijen dan data lingkungan Kabupaten Karawang.

> **Status:** antarmuka frontend/prototipe. Data operasional, akun, transaksi, notifikasi, dan beberapa aksi masih berupa data contoh atau state lokal; aplikasi belum terhubung ke backend atau API.

## Daftar isi

- [Teknologi](#teknologi)
- [Menjalankan proyek](#menjalankan-proyek)
- [Struktur folder](#struktur-folder)
- [Alur aplikasi](#alur-aplikasi)
- [Halaman dan fitur](#halaman-dan-fitur)
- [Desain dan animasi](#desain-dan-animasi)
- [Data dan batasan prototipe](#data-dan-batasan-prototipe)
- [Catatan pengembangan](#catatan-pengembangan)

## Teknologi

- React 19 dan TypeScript untuk antarmuka.
- Vite 8 untuk development server dan build.
- Tailwind CSS v4 melalui plugin Vite; styling utama dan sistem desain juga berada di CSS proyek.
- GSAP, ScrollTrigger, dan `@gsap/react` untuk animasi dan interaksi scroll.
- Oxfmt untuk memformat kode.
- Node.js 22 dan pnpm 10 sesuai `.mise.toml`.

## Menjalankan proyek

Pastikan Node.js 22 dan pnpm tersedia, lalu jalankan dari folder proyek:

```bash
pnpm install
pnpm dev
```

Vite menggunakan port dari variabel `PORT`; nilai default proyek adalah `8443`. Untuk menghasilkan build produksi dan melihat build tersebut secara lokal:

```bash
pnpm build
pnpm preview
```

Format file proyek dengan:

```bash
pnpm format
```

Skrip `package.json` belum menyediakan perintah test.

## Struktur folder

```text
.
├── index.html                  # Judul tab, favicon, root aplikasi
├── public/
│   ├── favicon.png             # Favicon logo Kabupaten Karawang
│   ├── karawang-emblem.png     # Lambang untuk branding aplikasi
│   └── eco-footer-mascot.png   # Ilustrasi halaman publik dan autentikasi
├── src/
│   ├── App.tsx                 # Landing page, autentikasi, workspace, dan halaman dashboard
│   ├── index.css               # Styling, token desain, layout responsif, dan animasi CSS
│   ├── main.tsx                # Mount React dan import CSS global
│   ├── assets/
│   │   ├── eco-hero-character.png
│   │   └── eco-mascot.png
│   └── data/
│       └── karawangDistricts.ts # Data batas dan wilayah peta vektor Karawang
├── .figma/                     # Konfigurasi integrasi Figma Make
├── .mise.toml                  # Versi Node.js dan pnpm yang disarankan
├── package.json
└── vite.config.ts
```

Sebagian besar komponen halaman saat ini didefinisikan di `src/App.tsx`; halaman belum dipecah menjadi modul terpisah dan belum menggunakan router.

## Alur aplikasi

`App` mengatur tiga tampilan utama melalui state React:

1. **Landing page** — halaman publik dengan navigasi anchor, pengenalan fitur, statistik, dan footer.
2. **Autentikasi** — formulir masuk/daftar dengan pilihan peran pada mode masuk.
3. **Workspace** — dashboard sesuai peran yang dipilih.

Perpindahan tampilan dilakukan di sisi klien tanpa perpindahan route. Tombol kembali dari autentikasi dan tombol kembali ke situs dari workspace memuat ulang aplikasi untuk memulai landing page dari awal. Posisi scroll juga direset saat tampilan utama berganti.

## Halaman dan fitur

### Landing page

- Hero dan ajakan untuk masuk atau menjelajahi dashboard.
- Statistik ringkas nasabah, setoran, dan estimasi emisi.
- Bagian layanan, alur setor sampah, preview data, ajakan bergabung, dan footer.
- Navigasi anchor untuk Beranda, Layanan, Data Lingkungan, Analisis, dan Tentang. Indikator aktif mengikuti klik dan posisi scroll.
- Loading screen sambutan sebelum landing page tampil. Kartu sapaan bertumpuk dan bergantian: “Selamat Datang”, “Wilujeng Sumping”, “Sugeng Rawuh”, dan “Welcome”.

### Masuk dan daftar

- Mode masuk menyediakan pilihan **Nasabah**, **Administrator**, dan **Intelijen**.
- Mode daftar berisi input nama, email, NIK opsional, telepon, kata sandi, dan konfirmasi kata sandi.
- Tombol mata menampilkan atau menyembunyikan kata sandi.
- Ada opsi demo sebagai nasabah.
- Tombol “Lupa password?” saat ini hanya elemen antarmuka dan belum menjalankan alur reset kata sandi.

### Workspace nasabah

Navigasi nasabah mencakup:

- **Beranda:** saldo, total setoran dan transaksi, kontribusi lingkungan, grafik, aksi cepat, dan transaksi terbaru.
- **Setoran Sampah:** tampilan langkah koneksi ECO ATM, deteksi, penimbangan, dan konfirmasi.
- **Riwayat Transaksi:** tabel, ringkasan, filter, dan paginasi contoh.
- **Tabungan & Penarikan:** saldo, form penarikan, pilihan tujuan pembayaran, dan status penarikan.
- **Kontribusi Lingkungan:** estimasi dampak dan ringkasan lingkungan.
- **Profil:** halaman pengaturan profil dan preferensi.

### Workspace administrator

Navigasi administrator mencakup:

- **Dashboard:** ringkasan nasabah, setoran, saldo, perangkat, transaksi, grafik, distribusi sampah, notifikasi, dan aktivitas.
- **Manajemen Nasabah:** daftar, status, dan ringkasan nasabah.
- **Jenis & Tarif Sampah:** kategori sampah, harga per kilogram, dan volume.
- **Transaksi Setoran** dan **Penarikan Dana**.
- **Perangkat ATM IoT** dan **Lokasi ATM:** status perangkat, kapasitas, jaringan, serta peta vektor Karawang.
- **Environmental Open Data:** daftar dataset publik.
- **Analytics & Prediction:** estimasi dan visualisasi analitik.
- **Laporan:** kartu kategori laporan dan opsi format ekspor.
- **Pengaturan:** profil, notifikasi, keamanan, hak akses, dan konfigurasi sistem.

### Workspace intelijen

- **Overview Intelligence** dan **Analisis Lingkungan:** ringkasan historis serta indikator lingkungan.
- **Prediksi ML:** proyeksi dan informasi model.
- **Estimasi Emisi:** estimasi reduksi emisi.
- **Simulasi Skenario:** kontrol volume dan persentase daur ulang yang memperbarui hasil proyeksi di frontend.
- **Open Data:** akses ke tampilan dataset lingkungan.

### Navigasi dan responsivitas workspace

- Sidebar dapat diperkecil dan menu navigasinya memiliki area scroll tersendiri.
- Pada layar kecil, sidebar dibuka sebagai menu mobile.
- Topbar memiliki pencarian, notifikasi, dan profil.
- Pindah menu menampilkan shimmer skeleton sebelum isi halaman.
- Layout tabel, kartu, grafik, dan form menyesuaikan ukuran layar.

## Desain dan animasi

Antarmuka memakai gaya **neo brutalism**. Token warna utamanya didefinisikan di bagian sistem visual `src/index.css`, termasuk `--ink`, `--paper`, `--acid`, `--brutal-blue`, `--brutal-purple`, dan `--brutal-orange`. Kartu menggunakan border kontras dan bayangan keras; pola titik, bentuk, dan kontrol dropdown mengikuti gaya yang sama.

Animasi menggunakan GSAP/ScrollTrigger serta keyframe CSS. Contohnya animasi masuk halaman dan kartu, grafik, perubahan menu, kartu loading, serta reveal saat scroll. Preferensi `prefers-reduced-motion` diperhatikan pada animasi utama.

Grafik dan ilustrasi peta dibuat sebagai elemen SVG/CSS di frontend. Favicon menggunakan `public/favicon.png`, sementara nama tab browser ditetapkan di `index.html` sebagai **EcoKarawang**.

## Data dan batasan prototipe

- Angka pada dashboard, profil, transaksi, setoran, penarikan, notifikasi, dan dataset adalah konten contoh di frontend.
- Form autentikasi tidak memverifikasi akun dan tidak mengirim data ke server; tombol masuk/daftar hanya memilih tampilan workspace.
- Tidak ada pemanggilan `fetch` atau client API pada implementasi frontend saat ini.
- Pencarian, filter, ekspor laporan, penyimpanan perubahan, dan beberapa kontrol lain masih berupa tampilan atau interaksi demo, bukan operasi persisten.
- Data peta berada di `src/data/karawangDistricts.ts`; peta tidak memerlukan layanan tile peta eksternal.
- Simulasi emisi dan skenario merupakan estimasi demo di browser, bukan hasil pengukuran operasional.

## Catatan pengembangan

- Titik masuk aplikasi: `src/main.tsx`.
- Navigasi peran, komponen halaman, state tampilan, dan data contoh: `src/App.tsx`.
- Styling global, media query, token tema, dan animasi: `src/index.css`.
- Judul dokumen dan favicon: `index.html`.
- Konfigurasi Vite memuat plugin React, Tailwind CSS, dan integrasi Figma Make; hindari menghapus plugin Figma jika aplikasi masih dijalankan di lingkungan Figma Make.
- Saat menambahkan backend, pisahkan data contoh dari komponen UI dan ganti handler demo dengan service/API yang sesuai.
