# Product Requirements Document (PRD)
# PRNG Toolkit: The Science of Chaos (Next.js 16 Overhaul)

---

### 1. Overview

Pembangkit bilangan acak semu (Pseudo-Random Number Generator atau PRNG) merupakan fondasi komputasi modern yang menopang simulasi stokastik, pemodelan Monte Carlo, pengembangan grafika komputer, hingga keamanan kriptografi. Kendati demikian, sebagian besar algoritma klasik memiliki cacat bawaan yang tidak kasat mata, seperti periodisitas pendek, korelasi dimensi tinggi (seperti bidang hiperplanar Marsaglia pada generator LCG), serta distribusi bit yang timpang. Perangkat lunak pengujian statistik standar industri (seperti NIST SP 800-22 atau Dieharder) umumnya berbasis terminal, sulit dikonfigurasi oleh mahasiswa, dan tidak menyediakan visualisasi visual yang intuitif.

PRNG Toolkit: The Science of Chaos dirancang ulang sebagai aplikasi web edukatif dan instrumen riset modern berbasis Next.js 16, React 19, dan TypeScript. Aplikasi ini menjembatani teori matematika tingkat lanjut dengan visualisasi interaktif yang elegan. Melalui pemrosesan latar belakang berbasis Web Workers, pengguna dapat menghasilkan ratusan ribu angka acak tanpa mengunci antarmuka browser, mengaudit distribusi melalui 5 uji hipotesis formal, memvisualisasikan cacat keacakan dalam kanvas 2D Noise Bitmap serta kubus 3D Hyperplane, dan membandingkan dua algoritma secara langsung (*side-by-side duel*). Platform ini ditujukan bagi mahasiswa sains komputasi, pengajar, peneliti pemodelan simulasi, serta pengembang yang membutuhkan verifikasi empiris terhadap kualitas data keacakan.

---

### 2. Requirements

#### Persyaratan Fungsional (Functional Requirements)
- **Multi-Algorithm Generator Engine**: Mendukung 7 algoritma PRNG (Mersenne Twister MT19937, PCG32, LCG dengan preset standar dan kustom, Xorshift, Middle-Square, RANDU berkarakter cacat historis, dan Blum Blum Shub untuk fondasi kriptografi).
- **Web Worker Off-Thread Processing**: Seluruh kalkulasi pembuatan deret bilangan dan pengujian statistik wajib dieksekusi di Web Worker terpisah agar antarmuka utama tetap responsif pada 60 frame per detik.
- **Rangkaian Uji Hipotesis Statistik Formal**: Melakukan audit otomatis mencakup Frequency (Monobit) Test, Runs Test, Chi-Square Uniformity Test, Autocorrelation (Lag-1) Test, dan Poker Test dengan kalkulasi $p$-value dan keputusan tolak/gagal tolak $H_0$.
- **Kartu Skor Eksekutif (Executive Scorecard)**: Menampilkan ringkasan status kelulusan (misalnya: 5/5 Passed) seketika di bagian teratas tab pengujian.
- **Auto-Expansion Tes Gagal**: Kartu rincian uji statistik yang gagal wajib otomatis terbuka (*auto-expanded*) untuk mempercepat diagnosis kecacatan generator.
- **Visualisasi Multidimensi Lengkap**:
  - Histogram distribusi nilai terobservasi versus nilai ekspektasi (Chi-Square).
  - Scatter plot autokorelasi berlabel $R_n \text{ vs } R_{n+1}$.
  - 2D Bit Density Noise Bitmap Canvas untuk visualisasi tekstur kekacauan hitam-putih.
  - 3D Marsaglia Hyperplane Cube Visualizer untuk mengungkap pola kisi pada generator cacat.
  - Shannon Entropy Gauge pengukur derajat ketidakteraturan bit per byte secara real-time.
- **Mode Komparasi Berdampingan (Side-by-Side Duel)**: Menjalankan dua algoritma secara serentak untuk membandingkan matriks visual dan kelulusan uji statistik secara komparatif.
- **Manajemen Dataset**: Ekspor data ke format CSV, XLSX, dan TXT (format mentah maupun ternormalisasi 0-1) serta impor berkas data eksternal untuk diaudit.
- **Integrasi Edukasi Kontekstual & Tab Teori**: Penjelasan rumus matematis berbasis KaTeX/MathJax disertai tooltip informasi cepat pada setiap parameter.

#### Persyaratan Non-Fungsional (Non-Functional Requirements)
- **Performa Komputasi**: Mampu menghasilkan dan menguji 100.000 sampel dalam waktu kurang dari 1,5 detik pada komputer standar tanpa penurunan responsivitas UI.
- **Keamanan Pasokan Dependensi**: Menghilangkan 100% dependensi skrip CDN eksternal berisiko tinggi (termasuk polyfill.io) dan mengemas seluruh dependensi secara lokal via NPM.
- **Aksesibilitas & Kontras Visual**: Mematuhi standar WCAG AA dengan rasio kontras minimal 4.5:1, dukungan navigasi keyboard, atribut ARIA lengkap, serta mode gelap dan terang terintegrasi.
- **Penyimpanan Lokal (Zero Database Overhead)**: Pengaturan preset generator, riwayat pengujian, dan dataset tersimpan aman pada LocalStorage / IndexedDB peramban pengguna.
- **Penyebaran Berkelanjutan (Deployment)**: Mendukung build statis modern yang siap dihosting pada Vercel dengan optimasi aset otomatis.

---

### 3. Core Features

#### A. Antarmuka Utama & Generator Tunggal
- Pilihan algoritma modular dengan deskripsi singkat 1 baris mengenai karakteristik teoretisnya.
- Panel parameter dinamis: LCG menampilkan input $a, c, m$ dan preset (Numerical Recipes, glibc, Java); Middle-Square menampilkan pilihan panjang digit benih (4, 6, 8 digit); Blum Blum Shub menampilkan parameter prima aman $p, q$.
- Penjana benih acak (*Auto-Seed Generator*) otomatis terisi saat halaman dimuat untuk mencegah kegagalan operasi pertama.
- Pilihan jumlah sampel fleksibel (1.000, 5.000, 10.000, 50.000, 100.000, hingga nilai kustom).

#### B. Audit Statistik & Kartu Skor Eksekutif
- Bilah ringkasan hasil audit: Indikator kelulusan total, waktu komputasi, dan tombol aksi cepat (*Unduh Hasil*, *Muat Ulang*, *Unggah Data Baru*).
- Panel uji hipotesis berjenjang (*Progressive Disclosure*):
  - Frequency (Monobit) Test dengan visualisasi balance meter 50%.
  - Runs Test dengan parameter Z-score dan kalkulasi $p$-value berbasis error function.
  - Chi-Square Uniformity Test dengan histogram komparasi 10 partisi.
  - Autocorrelation Test dengan scatter plot bergradien sumbu $R_n \text{ vs } R_{n+1}$.
  - Poker Test dengan visualisasi diagram batang proporsi probabilitas (semua beda, 1 pasang, 3 sejenis).

#### C. Laboratorium Visualisasi Chaos
- **2D Noise Bitmap Canvas**: Merender aliran bit keluaran PRNG menjadi citra statis beresolusi variabel (misal 256x256 atau 512x512 piksel). Generator berkualitas akan menampilkan derau putih seragam, sementara generator berkualitas rendah (seperti RANDU atau Middle-Square terdegradasi) akan menampakkan garis-garis berulang.
- **3D Hyperplane Cube**: Plot 3 dimensi interaktif yang memetakan triplet $(X_i, X_{i+1}, X_{i+2})$ ke dalam ruang kubus menggunakan Three.js/WebGL. Pengguna dapat merotasi kubus untuk melihat jatuhnya titik-titik acak ke dalam bidang-bidang datar (Teorema Marsaglia).
- **Shannon Entropy Gauge**: Meteran radial yang mengukur tingkat entropi informasi dalam rentang 0 hingga 8.000 bit/byte.

#### D. Mode Komparasi Algoritma (Side-by-Side Duel)
- Tampilan split panel komparatif antara Generator A (misal: RANDU) dan Generator B (misal: PCG32 atau MT19937).
- Visualisasi kanvas derau ganda yang disandingkan berdampingan.
- Tabel perbandingan metrik kunci: Skor kelulusan uji hipotesis, nilai entropi Shannon, dan kecepatan komputasi.

#### E. Impor, Ekspor, & Modul Edukasi
- Bilah alat impor berkas data CSV, XLSX, dan TXT dengan deteksi modulus otomatis.
- Dialog ekspor dataset dengan pilihan format nilai mentah (*raw integers*) atau ternormalisasi (*floating points 0-1*).
- Pusat edukasi komprehensif memuat sejarah algoritma, landasan matematika, dan glosarium istilah statistik.

---

### 4. User Flow

#### Alur Pengguna: Eksplorasi Generator Tunggal
1. Pengguna membuka aplikasi pada tab Generator. Benih (*seed*) default telah terisi otomatis.
2. Pengguna memilih algoritma (contoh: Mersenne Twister MT19937) dan menentukan jumlah sampel (contoh: 10.000 angka).
3. Pengguna menekan tombol "Generate & Analyze".
4. Web Worker mengeksekusi pembuatan bilangan dan menjalankan seluruh uji statistik di latar belakang.
5. Antarmuka beralih mulus ke tab Hasil Pengujian yang langsung menampilkan Executive Scorecard (5/5 Tests Passed).
6. Pengguna membuka kartu uji yang diinginkan untuk menelaah visualisasi histogram atau autokorelasi, atau langsung menekan tombol "Download Dataset".

#### Alur Pengguna: Mode Komparasi Algoritma (Duel Mode)
1. Pengguna mengaktifkan tab "Algoritma Duel".
2. Pengguna menetapkan Generator Primer (contoh: RANDU) dan Generator Pembanding (contoh: PCG32).
3. Pengguna menekan tombol "Jalankan Komparasi".
4. Dua Web Worker memproses data secara paralel.
5. Hasil visualisasi 2D Noise Canvas dan 3D Hyperplane ditampilkan berdampingan: RANDU memperlihatkan cacat garis-garis konsentris, sedangkan PCG32 menampilkan derau homogen tanpa pola.
6. Pengguna melihat tabel perbandingan statistik dan perbedaan skor kelulusan tes.

#### Alur Pengguna: Pengujian Data Eksternal (Custom Upload)
1. Pengguna memilih aksi "Unggah Data Eksternal" pada tab Pengujian.
2. Pengguna memasukkan berkas CSV atau XLSX dari perangkat lokal.
3. Sistem mendeteksi jumlah baris data dan memperkirakan nilai modulus secara otomatis.
4. Uji hipotesis dijalankan di Web Worker, dan hasil diagnostik ditampilkan dalam format kartu terstandarisasi.

---

### 5. Architecture

Aplikasi dibangun dengan pola arsitektur Client-Side High-Performance. Next.js 16 bertindak sebagai kerangka kerja antarmuka berbasis React 19 dengan dukungan Server Components dan Client Components yang dioptimasi untuk eksekusi browser.

Pemisahan beban kerja dilakukan secara ketat:
- **Main Thread (UI Layer)**: Menangani render komponen antarmuka, interaksi formulir, animasi transisi, perenderan grafik Chart.js, serta kanvas 3D WebGL (Three.js).
- **Web Worker Layer (Compute Engine)**: Berjalan pada utas terpisah (*dedicated worker*). Menerima pesan perintah (`postMessage`) yang memuat tipe algoritma, parameter, dan jumlah iterasi. Worker menghasilkan angka dalam bentuk `Uint32Array` teralokasi di memori, mengeksekusi perhitungan statistik matematis, lalu mengembalikan ringkasan data hasil uji kembali ke Main Thread.

```mermaid
graph TD
    subgraph Browser_UI_Main_Thread [Browser UI - Main Thread]
        UI[Komponen Antarmuka Next.js 16 / React 19]
        State[Zustand / Local State Manager]
        Canvas2D[2D Noise Bitmap Canvas Engine]
        Canvas3D[3D Three.js Marsaglia Hyperplane Cube]
        Charts[Chart.js Histogram & Scatter Plots]
    end

    subgraph Background_Workers [Web Worker Thread - Compute Engine]
        WorkerRouter[Worker Message Dispatcher]
        PRNGEngine[Algoritma PRNG MT19937 / PCG32 / LCG / BBS]
        StatsSuite[Rangkaian Uji Hipotesis Statistik NIST / Monobit / Runs]
        EntropyCalc[Kalkulator Entropi Shannon]
    end

    subgraph Client_Persistence [Penyimpanan Lokal Klien]
        LocalStorage[LocalStorage Preset Konfigurasi]
        IndexedDB[IndexedDB Cache Riwayat Dataset]
    end

    UI -->|Trigger Generate / Test| State
    State -->|Kirim Pesan postMessage| WorkerRouter
    WorkerRouter --> PRNGEngine
    PRNGEngine --> StatsSuite
    PRNGEngine --> EntropyCalc
    StatsSuite -->|Kirim Hasil Data| State
    EntropyCalc -->|Kirim Nilai Entropi| State
    State -->|Update State Render| Canvas2D
    State -->|Update Titik Koordinat| Canvas3D
    State -->|Update Dataset Grafik| Charts
    State <--> LocalStorage
    State <--> IndexedDB
```

---

### 6. Database Schema

Karena aplikasi ini berorientasi privasi dan dirancang bebas backend eksternal, seluruh penyimpanan data menggunakan IndexedDB dan LocalStorage pada sisi peramban klien.

```mermaid
erDiagram
    GENERATOR_PRESET ||--o{ TEST_RUN : generates
    TEST_RUN ||--|| STATISTICAL_AUDIT : produces
    TEST_RUN ||--o{ BENCHMARK_COMPARISON : participates

    GENERATOR_PRESET {
        string id PK
        string algorithm_name
        string preset_label
        json parameters
        int default_sample_count
        datetime created_at
    }

    TEST_RUN {
        string id PK
        string preset_id FK
        string source_type
        int sample_count
        string seed_value
        float shannon_entropy
        int duration_ms
        datetime executed_at
    }

    STATISTICAL_AUDIT {
        string id PK
        string test_run_id FK
        int passed_count
        int total_tests
        boolean is_overall_passed
        json monobit_result
        json runs_result
        json chi_square_result
        json autocorrelation_result
        json poker_result
    }

    BENCHMARK_COMPARISON {
        string id PK
        string run_a_id FK
        string run_b_id FK
        string comparison_notes
        datetime compared_at
    }
```

GENERATOR_PRESET
- string id (PK)
- string algorithm_name
- string preset_label
- json parameters
- int default_sample_count
- datetime created_at

TEST_RUN
- string id (PK)
- string preset_id (FK)
- string source_type
- int sample_count
- string seed_value
- float shannon_entropy
- int duration_ms
- datetime executed_at

STATISTICAL_AUDIT
- string id (PK)
- string test_run_id (FK)
- int passed_count
- int total_tests
- boolean is_overall_passed
- json monobit_result
- json runs_result
- json chi_square_result
- json autocorrelation_result
- json poker_result

BENCHMARK_COMPARISON
- string id (PK)
- string run_a_id (FK)
- string run_b_id (FK)
- string comparison_notes
- datetime compared_at

---

### 7. Tech Stack

- **Frontend Framework:** Next.js 16 (App Router) dan React 19. Memungkinkan struktur kode modern, pemuatan cepat, dan komponen UI yang terisolasi rapi.
- **Bahasa Pemrograman:** TypeScript (Strict Mode). Menjamin ketepatan tipe data matematis, parameter benih BigInt, dan kestabilan antarmuka algoritma.
- **Styling & Icons:** Tailwind CSS v4 dan Lucide React. Menyediakan tampilan antarmuka modern yang bersih, responsif, dan ramah mode gelap.
- **Komputasi Multithreading:** Web Workers API bawaan browser. Mengisolasi seluruh proses kalkulasi komputasi berat agar UI terbebas dari lagging.
- **Visualisasi Grafik:** Chart.js (histogram Chi-Square dan scatter plot autokorelasi) serta Three.js / WebGL murni (kanvas visualisasi 3D Hyperplane).
- **Perender Rumus Matematika:** KaTeX (atau MathJax terpaket lokal). Merender notasi ilmiah dan rumus hipotesis matematika secara instan tanpa ketergantungan CDN luar.
- **Pengolah Berkas Dataset:** SheetJS (xlsx) dan PapaParse (csv) terinstalasi lokal untuk pembacaan dan pembuatan berkas ekspor.
- **Penyimpanan Lokal:** IndexedDB (melalui pustaka ringan Idb) dan LocalStorage untuk persistensi konfigurasi pengguna.
- **Deployment:** Vercel dengan pipeline continuous integration otomatis.

---

### 8. Design Guidelines

Palet warna dirancang dengan tema ilmiah kontemporer (*Scientific Slate & Neon Chaos*), memadukan latar belakang netral yang sejuk dengan aksen warna fungsional untuk mengomunikasikan hasil statistik secara intuitif.

#### Palet Warna (Color Palette):
- **Warna Primer:** Deep Indigo (`#4f46e5` / `#6366f1`) dan Midnight Violet (`#4338ca`). Melambangkan ketelitian sains, kecerdasan matematis, dan kestabilan sistem. Digunakan pada tombol aksi utama, header aktif, dan garis pemandu.
- **Warna Sekunder:**
  - Emerald Green (`#10b981` / `#059669`): Digunakan untuk status kelulusan uji hipotesis (*Passed*), vonis keberhasilan, dan rasio proporsi normal.
  - Vivid Rose (`#f43f5e` / `#e11d48`): Digunakan untuk status kegagalan uji (*Failed*), peringatan anomali keacakan, serta batas kritis penolakan $H_0$.
  - Amber Gold (`#f59e0b`): Digunakan untuk status peringatan (*Warning*), degradasi periodisitas siklus, atau data tidak konklusif.
  - Electric Cyan (`#06b6d4`): Digunakan khusus pada visualisasi partikel 3D dan sorotan kanvas 2D Noise Bitmap.
- **Warna Netral:**
  - Mode Gelap: Dark Slate (`#0b0f19`), Card Background (`#111827`), dan Border (`#1f2937`).
  - Mode Terang: Crisp Canvas (`#f8fafc`), Card Pure White (`#ffffff`), dan Border (`#e2e8f0`).
  - Tipografi: Teks utama kontras tinggi (`#f1f5f9` pada mode gelap / `#0f172a` pada mode terang) dengan teks sekunder keterbacaan tinggi (`#94a3b8` / `#475569`).

---

### 9. Development Process Flow

Planning → Designing → Frontend Dev → Backend Dev → Integration → Testing

- **Planning:**
  - Menetapkan ruang lingkup perombakan arsitektur dari berkas statis monolitik ke Next.js 16 + TypeScript.
  - Mengonfirmasi seluruh formula matematis untuk 7 algoritma generator dan 5 uji hipotesis formal.
  - Mengeliminasi dependensi CDN luar yang rentan (`polyfill.io`).
- **Designing:**
  - Merancang arsitektur antarmuka berbasis prinsip *Three-Tier Progressive Disclosure*.
  - Menyusun tata letak *Executive Scorecard*, kanvas 2D Noise, kubus 3D Hyperplane, dan panel komparasi berdampingan.
  - Menetapkan token desain Tailwind CSS v4 yang konsisten untuk mode terang dan gelap.
- **Frontend Dev:**
  - Menginisialisasi proyek Next.js 16 dengan React 19, TypeScript, dan Tailwind CSS di repositori `PRNG-Toolkit`.
  - Mengimplementasikan komponen tab navigasi ramah aksesibilitas (ARIA-compliant).
  - Membangun kanvas interaktif 2D Bit Density dan visualisator 3D Three.js.
  - Mengintegrasikan KaTeX untuk perenderan rumus matematika hipotesis.
- **Backend Dev (Compute & Worker Layer):**
  - Membangun modul algoritma PRNG murni dengan presisi BigInt (MT19937, PCG32, LCG, Xorshift, Middle-Square, RANDU, Blum Blum Shub).
  - Menyusun modul kalkulasi statistik uji hipotesis dan penghitung entropi Shannon.
  - Mengemas seluruh logika ke dalam Web Worker independen (`prng.worker.ts`).
- **Integration:**
  - Menghubungkan komunikasi pesan dua arah (`postMessage`) antara UI utama dan Web Worker.
  - Mengintegrasikan alur impor/ekspor berkas CSV/XLSX.
  - Menghubungkan penyimpanan lokal IndexedDB untuk pencatatan riwayat uji.
- **Testing:**
  - Verifikasi matematis: Memvalidasi hasil perhitungan statistik terhadap nilai referensi baku NIST.
  - Pengujian performa: Memastikan eksekusi 100.000 angka tidak memicu frame drop pada peramban.
  - Pengujian kompatibilitas lintas peramban dan verifikasi build sebelum deployment ke Vercel.
