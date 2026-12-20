# RESIKA

Frontend untuk prototipe RESIKA (Recycle UNSIKA), platform bank sampah digital untuk nasabah, administrator, dan pemantauan lingkungan.

> **Status:** antarmuka frontend/prototipe. Data operasional, akun, transaksi, notifikasi, dan beberapa aksi masih berupa data contoh atau state lokal; aplikasi belum terhubung ke backend atau API.

## Daftar isi

- [Teknologi](#teknologi)
- [Menjalankan proyek](#menjalankan-proyek)
- [Struktur folder](#struktur-folder)
- [Perancangan sitemap dan user flow](#perancangan-sitemap-dan-user-flow)
- [Diagram sistem](#diagram-sistem)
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
│   │   └── eco-hero-character.png
│   └── data/
│       └── karawangDistricts.ts # Data batas dan wilayah peta vektor Karawang
├── diagrams/
│   ├── use-case.svg             # Peran dan fitur RESIKA
│   ├── flowchart.svg            # Alur penggunaan utama
│   └── erd.svg                  # Rancangan konseptual data
├── .figma/                     # Konfigurasi integrasi Figma Make
├── .mise.toml                  # Versi Node.js dan pnpm yang disarankan
├── package.json
└── vite.config.ts
```

Sebagian besar komponen halaman saat ini didefinisikan di `src/App.tsx`; halaman belum dipecah menjadi modul terpisah dan belum menggunakan router.

## Perancangan sitemap dan user flow

### Sitemap

```text
Landing page (/)
├── Beranda (#beranda)
├── Layanan (#layanan)
├── Kalkulator Sampah (#data)
├── Data Lingkungan (#environment-data)
├── Tentang (#tentang)
├── Masuk / Daftar Nasabah (tampilan SPA)
│   └── Workspace Nasabah
│       ├── Beranda
│       ├── Setoran Sampah
│       ├── Riwayat Transaksi
│       ├── Tabungan & Penarikan
│       ├── Kontribusi Lingkungan
│       └── Profil
└── Portal Administrator (/admin)
    └── Dashboard Administrator (/admin/dashboard)
        ├── Dashboard
        ├── Manajemen Nasabah
        ├── Jenis & Tarif Sampah
        ├── Transaksi Setoran
        ├── Penarikan Dana
        ├── Perangkat ATM IoT
        ├── Analytics & Prediction
        ├── Laporan
        └── Pengaturan
```

### User flow

- **Pengunjung:** membuka landing page, melihat layanan dan data lingkungan, lalu mencoba kalkulator nilai sampah atau masuk/daftar sebagai nasabah.
- **Nasabah:** masuk atau membuat akun → workspace nasabah → Setoran Sampah → memindai QR ECO-ATM → memasukkan sampah → melihat hasil deteksi dan berat → mengonfirmasi setoran.
- **Administrator:** membuka `/admin` → masuk ke portal administrator → `/admin/dashboard` → memilih modul melalui sidebar. Pengajuan penarikan dapat ditinjau dan disetujui atau ditolak dari halaman Penarikan Dana.

Semua alur di atas merupakan prototipe frontend. Login belum memvalidasi kredensial ke server, dan data transaksi maupun keputusan admin belum tersimpan secara persisten.

## Diagram sistem

Diagram berikut merangkum fungsi RESIKA yang tampak di antarmuka. Pengunjung dapat menjelajahi halaman publik dan kalkulator; nasabah dapat membuka workspace, melihat ringkasan dan riwayat, mencoba alur setoran, serta mengajukan penarikan; administrator dapat membuka dashboard, melihat modul pengelolaan, dan meninjau penarikan. Seluruh proses autentikasi dan data masih simulasi frontend.

### Use case

![Diagram use case RESIKA: peran pengunjung, nasabah, dan administrator beserta interaksinya dengan fitur prototipe.](diagrams/use-case.svg)

### Flowchart

Flowchart menunjukkan percabangan berdasarkan peran. Jalur nasabah mencakup alur setoran dari pemindaian QR hingga konfirmasi demo. Jalur administrator mencakup dashboard, tinjauan penarikan, serta analitik dan laporan. Diagram ini menjelaskan alur antarmuka saat ini, bukan proses backend yang sudah berjalan.

![Flowchart RESIKA: alur pengunjung, nasabah, dan administrator.](diagrams/flowchart.svg)

### ERD konseptual

Belum ada database di proyek ini. ERD di bawah adalah rancangan konseptual untuk pengembangan backend: data nasabah terhubung ke setoran, penarikan, dan transaksi saldo; setoran terdiri atas detail berdasarkan jenis sampah dan dapat dikaitkan dengan perangkat ATM. Harga saat transaksi disimpan pada detail setoran agar riwayat nilai tidak berubah ketika tarif diperbarui.

![ERD konseptual RESIKA yang diusulkan untuk penyimpanan data nasabah, setoran, jenis sampah, perangkat ATM, penarikan, dan transaksi saldo.](diagrams/erd.svg)

## Alur aplikasi

`App` mengatur tiga tampilan utama melalui state React:

1. **Landing page** — halaman publik dengan navigasi anchor, kalkulator nilai sampah, data lingkungan, pengenalan fitur, dan footer.
2. **Autentikasi nasabah** — formulir masuk/daftar pada alur utama; setelah dikirim, aplikasi membuka workspace nasabah.
3. **Portal administrator** — login terpisah di `/admin`, lalu dashboard di `/admin/dashboard`.
4. **Workspace nasabah** — dashboard nasabah dalam tampilan SPA, tanpa URL khusus.

Perpindahan halaman nasabah dilakukan di sisi klien tanpa route khusus. Posisi scroll direset saat tampilan utama berganti. Route administrator dibedakan dari halaman publik.

## Halaman dan fitur

### Landing page

- Hero dan ajakan untuk masuk atau menjelajahi dashboard.
- Statistik ringkas nasabah, setoran, dan estimasi emisi.
- Bagian layanan, alur setor sampah, kalkulator nilai sampah, data lingkungan, ajakan bergabung, dan footer.
- Navigasi anchor untuk Beranda, Layanan, Kalkulator Sampah, Data Lingkungan, dan Tentang. Indikator aktif mengikuti posisi scroll.
- Loading screen sambutan sebelum landing page tampil. Kartu sapaan bertumpuk dan bergantian: “Selamat Datang”, “Wilujeng Sumping”, “Sugeng Rawuh”, dan “Welcome”.

### Masuk dan daftar

- Login dan pendaftaran pada halaman utama khusus untuk nasabah.
- Login administrator memiliki URL terpisah di `/admin`.
- Mode daftar berisi input nama, email, NIK opsional, telepon, kata sandi, dan konfirmasi kata sandi.
- Tombol mata menampilkan atau menyembunyikan kata sandi.
- Tombol “Lupa password?” saat ini hanya elemen antarmuka dan belum menjalankan alur reset kata sandi.

### Workspace nasabah

Navigasi nasabah mencakup:

- **Beranda:** saldo, total setoran dan transaksi, kontribusi lingkungan, grafik, aksi cepat, dan transaksi terbaru.
- **Setoran Sampah:** alur pindai QR ECO-ATM, koneksi perangkat, deteksi, penimbangan, dan konfirmasi.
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
- **Perangkat ATM IoT:** pemantauan satu perangkat ECO-ATM di area kampus.
- **Analytics & Prediction:** estimasi dan visualisasi analitik.
- **Laporan:** kartu kategori laporan dan opsi format ekspor.
- **Pengaturan:** halaman Profil & Akun, Notifikasi, Keamanan, Hak Akses, dan Konfigurasi Sistem.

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

Grafik dan ilustrasi peta dibuat sebagai elemen SVG/CSS di frontend. Favicon menggunakan `public/favicon.png`, sementara nama tab browser ditetapkan di `index.html` sebagai **RESIKA**.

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
