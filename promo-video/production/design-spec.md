# Brief & design spec — Eco Karawang

## Mode dan tujuan
- Mode: kreasi bebas mandiri, dipilih pengguna.
- Produk: platform Bank Sampah Eco Karawang untuk setoran, saldo nasabah, pemantauan perangkat, data lingkungan, dan analisis.
- Tujuan: video pengenalan produk yang mudah dipahami warga dan mitra di Karawang.
- Audiens: warga/nasabah, calon mitra, dan pengelola lingkungan.
- Bahasa: Indonesia. Master: 1920×1080, 30 fps, 26,4 detik.
- Cerita: satu ekosistem digital menghubungkan setoran nyata, pencatatan nasabah, ECO ATM, dan analisis dampak.

## Keputusan produksi
| Permintaan/risiko | Keputusan |
|---|---|
| Screenshot dari proyek | Tangkap dari server lokal 8443; pakai halaman nyata sebagai tekstur, bukan merekonstruksi UI. |
| Nama dan nilai akun | Ganti nama, angka saldo/setoran, dan ID sesi pada salinan tangkapan saja; source aplikasi tidak disentuh. |
| Visual proyek | Pertahankan forest `#102A24`, dark `#101B19`, mint `#65DDA5`, acid `#B8F224`, purple `#7565F5`, cream `#F5F3E6`, batas tinta tebal, dan bayangan keras pada dashboard. |
| Tipografi | Inter untuk teks antarmuka; Plus Jakarta Sans untuk judul; serif hanya sebagai aksen press pada satu title card. |
| Gerak | Akrab, energik namun tertata. Easing utama bezier(0.25,0.46,0.45,0.94); hero spotlight memakai timing 172f dari kartu referensi, title card 55f, outro 145f dengan hold akhir 30f+. |
| BGM | House instrumental berenergi ringan, `House Vibez` (Lily J, Mixkit; keterangan lisensi proyek skill: Mixkit Stock Music Free License). Ekspor versi dengan BGM dan versi tanpa BGM. |
| Data dan klaim | Angka pada akun demo dibuat fiktif. Angka agregat/model yang tampak di halaman Intelijen diperlakukan sebagai demonstrasi antarmuka, bukan klaim hasil terverifikasi. |

## Arah visual
Tampilan produk menjadi panggungnya: dark forest untuk pembuka dan penutup, screenshot layar terang sebagai objek utama, serta aksen acid/mint untuk penanda. Bingkai hitam, grid titik, dan bayangan keras datang langsung dari dashboard neo-brutalis. Cahaya hanya menyorot hero pada pembuka; layar lain memakai gerakan kamera yang lambat supaya teks tetap terbaca. Tidak ada grain, neon, atau elemen dekoratif yang tidak ada hubungannya dengan sistem produk.

## Pemetaan fitur → bahasa gerak
| Fitur | Halaman bukti | Gerak | Kartu/varian |
|---|---|---|---|
| Identitas dan ajakan platform | Landing | Satu spotlight mengunci satu permukaan produk, push perlahan, naik dan settle | `spotlight-hero-card` · adaptasi halaman hero sebagai satu permukaan utama |
| Janji nilai produk | Title card | Kata masuk bergiliran dengan letterpress, satu kata diberi warna, garis menjadi penutup | `paper-title-card` · adaptasi warna forest/acid |
| Portal nasabah | Dashboard | Push kamera terkendali; caption menjelaskan nilai setoran dan pencatatan | `pagecam` grammar, panel screenshot asli |
| Setoran melalui ECO ATM | Setoran sampah | Pergerakan vertikal lambat untuk memperlihatkan langkah deteksi dan status perangkat | `pagecam` grammar, panel screenshot asli |
| Data dan analisis | Intelijen | Push ringan dan jeda baca pada kartu prediksi/model | `pagecam` grammar, panel screenshot asli |
| Penyatuan fitur | Outro | Empat panel fitur masuk dari empat arah, lalu wordmark mendapat ruang dan hold | `outro-group-photo-launch` · adaptasi susunan empat panel, timing sign-off dipertahankan |

## Keputusan data
File capture `dashboard.png` menggunakan label Nasabah Demo dan nilai sintetis. `deposit.png` mengganti sesi dan angka transaksi menjadi nilai demonstrasi. `intelligence.png` mengganti nama administrator dengan Tim Data Demo. Tangkapan layar referensi asli tetap disimpan sebagai pembanding dan tidak dipakai di film.

## Capture & rights notes
- The opening/closing landing image is a browser-chrome-free crop of the landing screenshot supplied by the user. The local landing page's entrance animation remained hidden in the automated capture, so the supplied authentic capture preserves the page as the user sees it. The dashboard, deposit and intelligence views are fresh local captures from the running app.
- Demo account labels and transaction values were sanitized on video-only captures; source product files remain untouched. Intelligence model figures remain visible as demonstration UI, not independently verified performance claims.
- Motion grammar is adapted from the three named shot-card references; it is not a pixel-level reproduction of their Gallery samples.
