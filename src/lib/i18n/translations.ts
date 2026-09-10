export type Language = "id" | "en";

export interface AlgorithmI18n {
  name: string;
  shortName: string;
  category: string;
  shortCategory: string;
  description: string;
  flawOrCharacteristic: string;
  period: string;
  range: string;
}

export interface TestI18n {
  name: string;
  description: string;
  nullHypothesis: string;
  thresholdCriteria: string;
}

export interface Translations {
  // Navigation
  brandSub: string;
  tabGenerator: string;
  tabDuel: string;
  tabEducation: string;
  tabAbout: string;
  themeToggle: string;
  navGithubTooltip: string;

  // Verdict Section / Executive Scorecard
  verdictPassed: (passed: number, total: number) => string;
  verdictFailed: (failed: number, total: number) => string;
  verdictComputing: string;
  headlinePassed: string;
  headlineFailed: string;
  headlineComputing: string;
  descPassed: (samples: string) => string;
  descFailed: string;
  descComputing: string;
  metaAlgo: string;
  metaSeed: string;
  btnCsv: string;
  btnXlsx: string;
  btnAuditReport: string;
  readoutTotalSamples: string;
  readoutDuration: string;
  readoutEntropy: string;
  readoutEntropyMax: string;
  readoutModulus: string;

  // Worker Stages
  stageStarting: string;
  stageUploading: string;
  stageGenerating: string;
  stageAuditing: string;
  stageVisualizing: string;
  stageCompleted: string;
  stageFailed: string;
  stageCanceled: string;
  workerErrorTitle: string;

  // Generator Config
  configTitle: string;
  configSubtitle: string;
  tabBuiltin: string;
  tabExternal: string;
  algoCountSuffix: string;
  algoLabel: string;
  paramSeedLabel: string;
  paramSeedRandomize: string;
  paramSampleLabel: string;
  btnRunAudit: string;
  btnRunning: string;
  uploadTitle: string;
  uploadSubtitle: string;
  uploadMinError: string;
  uploadEmptyError: string;
  lcgPresetLabel: string;
  lcgMultiplier: string;
  lcgIncrement: string;
  lcgModulus: string;
  msDigitsLabel: string;
  msDigitsUnit: (digits: number) => string;

  // Visualizations
  noiseTitle: string;
  noiseSubtitle: (mode: string, res: number) => string;
  noiseModeGrayscale: string;
  noiseModeBinary: string;
  noiseBtnToggle: (current: string) => string;
  noiseCaption: string;
  cubeTitle: string;
  cubeSubtitle: string;
  cubeHint: string;
  cubeAutoRotate: (on: boolean) => string;
  cubeMarsagliaAngle: string;
  cubeReset: string;
  cubeCaption: string;

  // Statistical Tests
  testsHeaderTitle: string;
  testsHeaderSubtitle: string;
  testsOpenAll: string;
  testsCloseAll: string;
  testsEmpty: string;
  testPassedLabel: string;
  testFailedLabel: string;
  testHypothesisHeader: string;
  testFormulaHeader: string;
  testMetricsHeader: string;
  testChartHeader: string;
  detailsKeyMap: Record<string, string>;
  decisionValueMap: Record<string, string>;
  metricCritical: string;
  metricPreconditionFailed: string;
  testMeta: Record<string, TestI18n>;

  // Charts
  chartObservedFreq: string;
  chartExpectedFreq: string;
  chartObservedCombo: string;
  chartExpectedCombo: string;
  pokerCategoryAllDiff: string;
  pokerCategoryOnePair: string;
  pokerCategoryThreeKind: string;

  // Algorithms Metadata
  algoMeta: Record<string, AlgorithmI18n>;

  // Duel Tab
  duelTitle: string;
  duelSubtitle: string;
  duelSideA: string;
  duelSideB: string;
  duelSeedLabel: string;
  duelSampleLabel: string;
  duelStartBtn: string;
  duelRunningBtn: string;
  duelTestsPassed: (passed: number, total: number) => string;
  duelEntropyLabel: string;

  // Education Tab
  eduTitle: string;
  eduLead1: string;
  eduLead2: string;
  eduSec1Title: string;
  eduSec2Title: string;

  // About Section
  aboutTitle: string;
  aboutDesc: string;
  aboutDevTitle: string;
  aboutDevName: string;
  aboutDevRole: string;
  aboutBio: string;
  aboutProfileLink: string;
  aboutRepoLink: string;
  aboutFeaturesTitle: string;
  aboutFeaturesList: string[];
  footerCopyright: string;
  footerCreatedBy: string;
  footerRepoLink: string;
  footerTech: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  id: {
    brandSub: "Audit statistik NIST SP 800-22",
    tabGenerator: "Generator & Audit",
    tabDuel: "Komparasi Duel",
    tabEducation: "Teori & Edukasi",
    tabAbout: "Tentang",
    themeToggle: "Ganti mode tema",
    navGithubTooltip: "Repositori GitHub",

    verdictPassed: (p, t) => `${p} dari ${t} uji statistik lulus`,
    verdictFailed: (f, t) => `${f} dari ${t} uji statistik gagal`,
    verdictComputing: "Menjalankan komputasi worker...",
    headlinePassed: "Distribusi pseudo-acak ini memenuhi standar uji NIST.",
    headlineFailed: "Anomali statistik atau korelasi terdeteksi pada deret ini.",
    headlineComputing: "Menjalankan baterai uji hipotesis statistik...",
    descPassed: (samples) =>
      `Tidak ditemukan korelasi berulang, bias kutub bit, atau periodisitas pendek yang signifikan pada ${samples} sampel yang diuji.`,
    descFailed:
      "Pengujian mendeteksi adanya keteraturan berulang, ketimpangan frekuensi bit, atau korelasi kisi non-acak.",
    descComputing:
      "Web Worker sedang memproses kalkulasi matematika dan pengujian hipotesis di latar belakang.",
    metaAlgo: "Algoritma:",
    metaSeed: "Seed:",
    btnCsv: "CSV",
    btnXlsx: "XLSX",
    btnAuditReport: "Laporan audit",
    readoutTotalSamples: "Total sampel",
    readoutDuration: "Durasi komputasi",
    readoutEntropy: "Entropi Shannon",
    readoutEntropyMax: "maks 8.0",
    readoutModulus: "Modulus operasi",

    stageStarting: "Memulai worker...",
    stageUploading: "Mengunggah dataset...",
    stageGenerating: "Menghasilkan deret pseudo-acak...",
    stageAuditing: "Menjalankan suite uji statistik NIST...",
    stageVisualizing: "Finalisasi kalkulasi visual...",
    stageCompleted: "Selesai",
    stageFailed: "Gagal",
    stageCanceled: "Dibatalkan",
    workerErrorTitle: "Kesalahan Worker:",

    configTitle: "Konfigurasi generator",
    configSubtitle: "Pilih algoritma, atur nilai seed, lalu jalankan audit ulang.",
    tabBuiltin: "Generator bawaan",
    tabExternal: "Unggah dataset eksternal",
    algoCountSuffix: "algoritma tersedia",
    algoLabel: "Algoritma PRNG",
    paramSeedLabel: "Nilai seed (awal)",
    paramSeedRandomize: "Acak seed baru",
    paramSampleLabel: "Jumlah sampel bilangan",
    btnRunAudit: "Jalankan generasi & audit statistik",
    btnRunning: "Memproses komputasi worker...",
    uploadTitle: "Pilih Berkas CSV atau TXT",
    uploadSubtitle: "Satu angka per baris atau nilai dipisah koma (minimal 100 sampel)",
    uploadMinError: "Dataset harus memiliki minimal 100 angka untuk uji statistik.",
    uploadEmptyError: "Berkas kosong atau tidak dapat dibaca.",
    lcgPresetLabel: "Preset parameter:",
    lcgMultiplier: "Pengali (a)",
    lcgIncrement: "Penambahan (c)",
    lcgModulus: "Modulus (m)",
    msDigitsLabel: "Panjang digit tengah:",
    msDigitsUnit: (d) => `${d} Digit`,

    noiseTitle: "Visualisasi noise bitmap 2D",
    noiseSubtitle: (mode, res) =>
      `${mode} (${res}x${res}) pemetaan kerapatan bit untuk mendeteksi artefak visual.`,
    noiseModeGrayscale: "Grayscale",
    noiseModeBinary: "Biner",
    noiseBtnToggle: (curr) => `Mode: ${curr === "grayscale" ? "Biner" : "Grayscale"}`,
    noiseCaption:
      "Generator berkualitas seperti MT19937 menghasilkan tekstur statis murni tanpa pola teratur. Generator yang cacat seperti RANDU atau Middle-Square akan menampilkan garis diagonal atau blok statis beku.",
    cubeTitle: "Kubus hiperplanar 3D",
    cubeSubtitle: "Marsaglia lattice: plot triplet koordinat (Xn, Xn+1, Xn+2), Teorema Marsaglia (1968).",
    cubeHint: "Geser kursor mouse untuk memutar sudut pandang 3D",
    cubeAutoRotate: (on) => `Auto-putar: ${on ? "ON" : "OFF"}`,
    cubeMarsagliaAngle: "Sudut Marsaglia",
    cubeReset: "Reset",
    cubeCaption:
      "Generator modern seperti PCG32 dan MT19937 mengisi volume ruang secara seragam. Menguji RANDU akan memperlihatkan seluruh titik terperangkap rapi hanya dalam 15 bidang datar paralel.",

    testsHeaderTitle: "Rincian pengujian hipotesis statistik",
    testsHeaderSubtitle: "NIST SP 800-22: klik baris untuk memeriksa formulasi matematis dan nilai observasi.",
    testsOpenAll: "Buka semua",
    testsCloseAll: "Tutup semua",
    testsEmpty: "Belum ada hasil uji statistik yang tersedia.",
    testPassedLabel: "LULUS",
    testFailedLabel: "GAGAL",
    testHypothesisHeader: "Hipotesis Nol (H0) & Kriteria Ambang",
    testFormulaHeader: "Formulasi Matematis (Standar NIST)",
    testMetricsHeader: "Rincian Metrik Terkalkulasi",
    testChartHeader: "Distribusi Observasi vs Ekspektasi",

    detailsKeyMap: {
      "Total Bit Dianalisis": "Total Bit Dianalisis",
      "Bit 1 Terobservasi": "Bit 1 Terobservasi",
      "Bit 0 Terobservasi": "Bit 0 Terobservasi",
      "Statistik Sn": "Statistik Sn",
      "P-Value": "P-Value",
      "Keputusan Uji": "Keputusan Uji",
      "Jumlah Runs Terdeteksi (Vn)": "Jumlah Runs Terdeteksi (Vn)",
      "Ekspektasi Teoretis Runs": "Ekspektasi Teoretis Runs",
      "Statistik Chi-Square (χ²)": "Statistik Chi-Square (χ²)",
      "Statistik Chi-Square": "Statistik Chi-Square",
      "Nilai Kritis Ambang Batas": "Nilai Kritis Ambang Batas",
      "Ekspektasi Tiap Partisi": "Ekspektasi Tiap Partisi",
      "Statistik Z-Score": "Statistik Z-Score",
      "Koefisien Estimasi Rho": "Koefisien Estimasi Rho",
      "Ambang Batas Kritis": "Ambang Batas Kritis",
      "Tiga Digit Beda (Semua Beda)": "Tiga Digit Beda (Semua Beda)",
      "Satu Pasang (Pair)": "Satu Pasang (Pair)",
      "Tiga Sejenis (Kembar 3)": "Tiga Sejenis (Kembar 3)",
      "Penyebab Kegagalan": "Penyebab Kegagalan",
      "Deviasi Proporsi": "Deviasi Proporsi",
      "Batas Maksimum": "Batas Maksimum",
      "Alasan": "Alasan"
    },
    decisionValueMap: {
      "Gagal Menolak H0 (Lulus - Proporsi Normal)": "Gagal Menolak H0 (Lulus: Proporsi Normal)",
      "Tolak H0 (Gagal - Proporsi Timpang)": "Tolak H0 (Gagal: Proporsi Timpang)",
      "Gagal Menolak H0 (Lulus - Pola Osilasi Wajar)": "Gagal Menolak H0 (Lulus: Pola Osilasi Wajar)",
      "Tolak H0 (Gagal - Pola Pergantian Terlalu Kaku/Bergerombol)": "Tolak H0 (Gagal: Pola Pergantian Terlalu Kaku/Bergerombol)",
      "Gagal Menolak H0 (Lulus - Distribusi Seragam Rata)": "Gagal Menolak H0 (Lulus: Distribusi Seragam Rata)",
      "Tolak H0 (Gagal - Terjadi Penumpukan Nilai Tidak Wajar)": "Tolak H0 (Gagal: Terjadi Penumpukan Nilai Tidak Wajar)",
      "Gagal Menolak H0 (Lulus - Independensi Terjamin)": "Gagal Menolak H0 (Lulus: Independensi Terjamin)",
      "Tolak H0 (Gagal - Terdeteksi Korelasi Serial Signifikan)": "Tolak H0 (Gagal: Terdeteksi Korelasi Serial Signifikan)",
      "Gagal Menolak H0 (Lulus - Distribusi Peluang Akurat)": "Gagal Menolak H0 (Lulus: Distribusi Peluang Akurat)",
      "Tolak H0 (Gagal - Pola Digit Menyimpang dari Teori)": "Tolak H0 (Gagal: Pola Digit Menyimpang dari Teori)",
      "Tolak H0 (Gagal Prasyarat Distribusi)": "Tolak H0 (Gagal: Prasyarat Distribusi)"
    },
    metricCritical: "Kritis",
    metricPreconditionFailed: "Gagal (Prasyarat Proporsi Gagal)",

    testMeta: {
      monobit: {
        name: "Frequency (Monobit) Test",
        description: "Uji keacakan paling fundamental. Menilai apakah perbandingan angka 0 dan 1 terdistribusi secara seimbang tanpa kecenderungan bias kutub.",
        nullHypothesis: "Deret biner acak seragam: Probabilitas munculnya bit 1 sama dengan probabilitas bit 0 (P = 0.5).",
        thresholdCriteria: "P-Value >= 0.01 (Ambang toleransi tingkat signifikansi 1%)"
      },
      runs: {
        name: "Runs Test (Osilasi Bit)",
        description: "Menganalisis panjang dan jumlah untaian bit sejenis tanpa putus (contoh: 11111 atau 0000). Jika bit terlalu sering berganti atau terlalu jarang, deret dinilai tidak acak.",
        nullHypothesis: "Pergantian antara rangkaian bit 0 dan 1 berlangsung secara alamiah tanpa pengelompokan yang kaku.",
        thresholdCriteria: "P-Value >= 0.01 (Tingkat Signifikansi α = 1%)"
      },
      chisquare: {
        name: "Chi-Square Uniformity Test",
        description: "Memastikan seluruh bilangan terdistribusi secara rata pada seluruh rentang nilai tanpa menumpuk di area tertentu.",
        nullHypothesis: "Angka-angka terdistribusi seragam secara merata di 10 subdivisi interval (masing-masing menampung 10% data).",
        thresholdCriteria: "Statistik Chi² <= 16.919 (Derajat kebebasan = 9, α = 0.05)"
      },
      autocorrelation: {
        name: "Autocorrelation Test (Lag-1)",
        description: "Menguji independensi statistik apakah nilai yang baru saja keluar mempengaruhi nilai berikutnya (contoh: angka tinggi selalu diikuti angka rendah).",
        nullHypothesis: "Setiap bilangan muncul secara independen tanpa keterikatan terhadap bilangan sebelumnya (korelasi lag-1 = 0).",
        thresholdCriteria: "|Z| <= 1.96 (Tingkat Kepercayaan 95%, α = 0.05)"
      },
      poker: {
        name: "Poker Test (Kombinasi Digit)",
        description: "Memperlakukan tiga digit terakhir setiap angka seperti kartu poker. Menilai apakah frekuensi pasangan digit mematuhi teori peluang murni.",
        nullHypothesis: "Frekuensi kombinasi tiga digit mematuhi peluang teoritis: ~72% berbeda semua, ~27% satu pasang, ~1% tiga angka kembar.",
        thresholdCriteria: "Statistik Chi² <= 5.991 (Derajat kebebasan = 2, α = 0.05)"
      }
    },

    chartObservedFreq: "Frekuensi Terobservasi",
    chartExpectedFreq: "Frekuensi Ekspektasi Teoretis",
    chartObservedCombo: "Kombinasi Terobservasi",
    chartExpectedCombo: "Ekspektasi Teoretis",
    pokerCategoryAllDiff: "Semua Beda (~72%)",
    pokerCategoryOnePair: "Satu Pasang (~27%)",
    pokerCategoryThreeKind: "Tiga Sejenis (~1%)",

    algoMeta: {
      mt19937: {
        name: "Mersenne Twister (MT19937)",
        shortName: "Mersenne Twister",
        category: "Modern Berperiode Tinggi",
        shortCategory: "Modern periode-tinggi",
        description: "Algoritma standar industri simulasi ilmiah dengan periode masif dan ekuidistribusi 623 dimensi.",
        flawOrCharacteristic: "Lulus hampir seluruh uji statistik standar; tidak aman untuk kriptografi tanpa tempering tambahan.",
        period: "2^19937 - 1",
        range: "2¹⁹⁹³⁷ - 1"
      },
      pcg32: {
        name: "PCG32 (Permuted Congruential)",
        shortName: "PCG32",
        category: "Modern Berperiode Tinggi",
        shortCategory: "Modern",
        description: "Generasi modern yang memadukan LCG 64-bit dengan permutasi keluaran non-linier untuk kecepatan dan kualitas prima.",
        flawOrCharacteristic: "Lolos uji BigCrush NIST; sangat hemat memori dan tahan korelasi linear.",
        period: "2^64",
        range: "2⁶⁴"
      },
      lcg: {
        name: "Linear Congruential Generator (LCG)",
        shortName: "Linear Congruential",
        category: "Kongruensial Linier",
        shortCategory: "Klasik",
        description: "Formula rekursif klasik X_(n+1) = (aX_n + c) mod m dengan preset standar pustaka komputasi ternama.",
        flawOrCharacteristic: "Bit orde rendah memiliki periodisitas sangat pendek; rentan pola kisi Marsaglia.",
        period: "Hingga m",
        range: "hingga m"
      },
      randu: {
        name: "RANDU (LCG Cacat Historis)",
        shortName: "RANDU",
        category: "Edukasi Historis",
        shortCategory: "Cacat (historis)",
        description: "LCG tahun 1960-an buatan IBM (a=65539, c=0, m=2^31) yang terkenal karena cacat hiperplanar berat.",
        flawOrCharacteristic: "Titik-titik 3D terperangkap hanya dalam 15 bidang datar, merusak keandalan simulasi Monte Carlo.",
        period: "2^29",
        range: "2²⁹"
      },
      xorshift: {
        name: "Xorshift (Marsaglia 32-bit)",
        shortName: "Xorshift",
        category: "Manipulasi Bit",
        shortCategory: "Modern, cepat",
        description: "Generator ultra-cepat berbasis operasi XOR dan bit-shift tanpa perkalian numerik.",
        flawOrCharacteristic: "Sangat cepat dieksekusi prosesor; menunjukkan kelemahan linearitas pada uji bobot matriks biner.",
        period: "2^32 - 1",
        range: "2³² - 1"
      },
      ms: {
        name: "Middle-Square (von Neumann, 1949)",
        shortName: "Middle-Square",
        category: "Edukasi Historis",
        shortCategory: "Historis",
        description: "Metode kuadrat tengah historis oleh John von Neumann untuk komputer ENIAC.",
        flawOrCharacteristic: "Cenderung cepat jatuh ke dalam siklus berulang pendek atau titik nol permanen (zero loop trap).",
        period: "Variabel (Sangat Pendek)",
        range: "variabel"
      },
      bbs: {
        name: "Blum Blum Shub (BBS)",
        shortName: "Blum Blum Shub",
        category: "Fondasi Kriptografi",
        shortCategory: "Kriptografis",
        description: "Generator keamanan kriptografis berbasis kekerasan komputasi faktorisasi bilangan bulat X_(n+1) = X_n^2 mod M.",
        flawOrCharacteristic: "Sangat aman secara kriptografi, namun komputasinya lebih berat dibanding generator simulasi biasa.",
        period: "λ(λ(M))",
        range: "λ(λ(M))"
      }
    },

    duelTitle: "Komparasi Duel: Evaluasi Komparatif 2 PRNG",
    duelSubtitle: "Bandingkan perilaku acak, integritas visual 2D noise, dan hasil audit NIST secara langsung.",
    duelSideA: "Sisi A",
    duelSideB: "Sisi B",
    duelSeedLabel: "Seed bersama",
    duelSampleLabel: "Jumlah sampel",
    duelStartBtn: "Mulai Uji Duel",
    duelRunningBtn: "Menjalankan komputasi...",
    duelTestsPassed: (p, t) => `${p}/${t} Uji Lolos`,
    duelEntropyLabel: "Entropi:",

    eduTitle: "The Science of Chaos: Teori Bilangan Pseudo-Acak",
    eduLead1:
      "Secara fundamental, komputer digital beroperasi pada prinsip deterministik: instruksi yang sama dengan masukan yang sama akan selalu menghasilkan luaran yang identik. Oleh karena itu, komputer tidak mampu menghasilkan keacakan sejati tanpa sensor entropi fisik (seperti desah termal sirkuit atau peluruhan radioaktif).",
    eduLead2:
      "Sebagai gantinya, ilmu komputasi mengandalkan Pseudorandom Number Generator (PRNG), yaitu algoritma rekursif terukur yang menghasilkan deret bilangan deterministik yang secara statistik tidak dapat dibedakan dari desah acak murni.",
    eduSec1Title: "1. Anatomi Algoritma PRNG",
    eduSec2Title: "2. Protokol Pengujian Statistik NIST SP 800-22",

    aboutTitle: "Tentang PRNG Toolkit",
    aboutDesc:
      "PRNG Toolkit adalah laboratorium simulasi dan audit statistik komputasi berkinerja tinggi untuk menguji kualitas generator bilangan pseudo-acak secara ilmiah berdasarkan standar NIST SP 800-22.",
    aboutDevTitle: "Pengembang",
    aboutDevName: "Benny Pepper",
    aboutDevRole: "Software Engineer & Computational Explorer",
    aboutBio:
      "Dibangun dengan fokus pada presisi matematis, performa thread asinkron, dan desain antarmuka instrumen ilmiah yang bersih tanpa distraksi visual.",
    aboutProfileLink: "Profil GitHub",
    aboutRepoLink: "Repositori GitHub",
    aboutFeaturesTitle: "Kapabilitas Utama",
    aboutFeaturesList: [
      "Arsitektur Web Worker multithreaded untuk komputasi ratusan ribu bilangan tanpa memblokir antarmuka.",
      "7 algoritma PRNG: Mersenne Twister, PCG32, Linear Congruential, RANDU, Xorshift, Middle-Square, dan Blum Blum Shub.",
      "Baterai uji hipotesis statistik NIST SP 800-22: Monobit, Runs, Chi-Square, Autokorelasi, dan Poker.",
      "Visualisasi dual-viewport: kanvas desah 2D dan kisi hiperplanar 3D Three.js untuk demonstrasi Teorema Marsaglia.",
      "Mode komparasi duel berdampingan serta ekspor data ke format CSV, XLSX, dan JSON."
    ],
    footerCopyright: "PRNG Toolkit: The Science of Chaos (Standar Evaluasi NIST SP 800-22)",
    footerCreatedBy: "Dikembangkan oleh",
    footerRepoLink: "Repositori GitHub",
    footerTech: "Dibuat dengan Next.js 16, React 19, TypeScript & Three.js"
  },
  en: {
    brandSub: "NIST SP 800-22 statistical audit",
    tabGenerator: "Generator & Audit",
    tabDuel: "Duel Comparison",
    tabEducation: "Theory & Papers",
    tabAbout: "About",
    themeToggle: "Toggle theme mode",
    navGithubTooltip: "GitHub Repository",

    verdictPassed: (p, t) => `${p} of ${t} statistical tests passed`,
    verdictFailed: (f, t) => `${f} of ${t} statistical tests failed`,
    verdictComputing: "Worker computation in progress...",
    headlinePassed: "This pseudo-random sequence satisfies NIST audit standards.",
    headlineFailed: "Statistical anomalies or correlations detected in this sequence.",
    headlineComputing: "Executing statistical hypothesis testing suite...",
    descPassed: (samples) =>
      `No significant recurring correlations, bit polarity bias, or short periodicities were found across ${samples} evaluated samples.`,
    descFailed:
      "Tests detected recurring patterns, bit frequency imbalances, or non-random lattice structures.",
    descComputing:
      "The dedicated Web Worker is performing numerical generations and hypothesis evaluations in the background.",
    metaAlgo: "Algorithm:",
    metaSeed: "Seed:",
    btnCsv: "CSV",
    btnXlsx: "XLSX",
    btnAuditReport: "Audit report",
    readoutTotalSamples: "Total samples",
    readoutDuration: "Execution time",
    readoutEntropy: "Shannon entropy",
    readoutEntropyMax: "max 8.0",
    readoutModulus: "Operating modulus",

    stageStarting: "Initializing worker...",
    stageUploading: "Uploading dataset...",
    stageGenerating: "Generating pseudo-random sequence...",
    stageAuditing: "Executing NIST statistical test battery...",
    stageVisualizing: "Finalizing visual calculations...",
    stageCompleted: "Completed",
    stageFailed: "Failed",
    stageCanceled: "Canceled",
    workerErrorTitle: "Worker Error:",

    configTitle: "Generator configuration",
    configSubtitle: "Select an algorithm, configure seed parameters, and execute audit.",
    tabBuiltin: "Built-in generator",
    tabExternal: "Upload external dataset",
    algoCountSuffix: "algorithms available",
    algoLabel: "PRNG Algorithm",
    paramSeedLabel: "Initial seed value",
    paramSeedRandomize: "Randomize seed",
    paramSampleLabel: "Sample size",
    btnRunAudit: "Run generation & statistical audit",
    btnRunning: "Computing on Web Worker...",
    uploadTitle: "Choose CSV or TXT File",
    uploadSubtitle: "One number per line or comma-separated values (minimum 100 samples)",
    uploadMinError: "The dataset must contain at least 100 numbers for statistical evaluation.",
    uploadEmptyError: "The file is empty or could not be read.",
    lcgPresetLabel: "Parameter presets:",
    lcgMultiplier: "Multiplier (a)",
    lcgIncrement: "Increment (c)",
    lcgModulus: "Modulus (m)",
    msDigitsLabel: "Middle digit extraction length:",
    msDigitsUnit: (d) => `${d} Digits`,

    noiseTitle: "2D bitmap noise visualizer",
    noiseSubtitle: (mode, res) =>
      `${mode} (${res}x${res}) bit-density mapping to reveal visual artifacts.`,
    noiseModeGrayscale: "Grayscale",
    noiseModeBinary: "Binary",
    noiseBtnToggle: (curr) => `Mode: ${curr === "grayscale" ? "Binary" : "Grayscale"}`,
    noiseCaption:
      "High-quality generators such as MT19937 produce pure white noise with zero recognizable regularity. Flawed generators such as RANDU or Middle-Square display noticeable diagonal stripes or frozen static blocks.",
    cubeTitle: "3D hyperplane lattice cube",
    cubeSubtitle: "Marsaglia lattice: coordinate triplet plot (Xn, Xn+1, Xn+2), Marsaglia Theorem (1968).",
    cubeHint: "Click and drag to rotate the 3D unit cube",
    cubeAutoRotate: (on) => `Auto-rotate: ${on ? "ON" : "OFF"}`,
    cubeMarsagliaAngle: "Marsaglia View",
    cubeReset: "Reset",
    cubeCaption:
      "Modern generators like PCG32 and MT19937 distribute points uniformly throughout the volume. Inspecting RANDU reveals that points collapse into exactly 15 parallel planar sheets.",

    testsHeaderTitle: "Statistical hypothesis testing breakdown",
    testsHeaderSubtitle: "NIST SP 800-22: click any test row to inspect mathematical formulas and observations.",
    testsOpenAll: "Expand all",
    testsCloseAll: "Collapse all",
    testsEmpty: "No statistical test results available yet.",
    testPassedLabel: "PASS",
    testFailedLabel: "FAIL",
    testHypothesisHeader: "Null Hypothesis (H0) & Critical Thresholds",
    testFormulaHeader: "Mathematical Formulation (NIST Standard)",
    testMetricsHeader: "Calculated Metrics Breakdown",
    testChartHeader: "Observed vs Expected Distribution",

    detailsKeyMap: {
      "Total Bit Dianalisis": "Total Bits Evaluated",
      "Bit 1 Terobservasi": "Observed Bit 1s",
      "Bit 0 Terobservasi": "Observed Bit 0s",
      "Statistik Sn": "Sn Statistic",
      "P-Value": "P-Value",
      "Keputusan Uji": "Test Decision",
      "Jumlah Runs Terdeteksi (Vn)": "Detected Runs (Vn)",
      "Ekspektasi Teoretis Runs": "Theoretical Expected Runs",
      "Statistik Chi-Square (χ²)": "Chi-Square Statistic (χ²)",
      "Statistik Chi-Square": "Chi-Square Statistic",
      "Nilai Kritis Ambang Batas": "Critical Threshold Value",
      "Ekspektasi Tiap Partisi": "Per-Bin Expectation",
      "Statistik Z-Score": "Z-Score Statistic",
      "Koefisien Estimasi Rho": "Estimated Rho Coefficient",
      "Ambang Batas Kritis": "Critical Threshold",
      "Tiga Digit Beda (Semua Beda)": "All Distinct (abc)",
      "Satu Pasang (Pair)": "One Pair (aab)",
      "Tiga Sejenis (Kembar 3)": "Three of a Kind (aaa)",
      "Penyebab Kegagalan": "Failure Reason",
      "Deviasi Proporsi": "Proportion Deviation",
      "Batas Maksimum": "Maximum Bound",
      "Alasan": "Reason"
    },
    decisionValueMap: {
      "Gagal Menolak H0 (Lulus - Proporsi Normal)": "Fail to Reject H0 (Passed: Normal Proportion)",
      "Tolak H0 (Gagal - Proporsi Timpang)": "Reject H0 (Failed: Biased Proportion)",
      "Gagal Menolak H0 (Lulus - Pola Osilasi Wajar)": "Fail to Reject H0 (Passed: Natural Oscillation)",
      "Tolak H0 (Gagal - Pola Pergantian Terlalu Kaku/Bergerombol)": "Reject H0 (Failed: Rigid Clustering / Alternation)",
      "Gagal Menolak H0 (Lulus - Distribusi Seragam Rata)": "Fail to Reject H0 (Passed: Uniform Distribution)",
      "Tolak H0 (Gagal - Terjadi Penumpukan Nilai Tidak Wajar)": "Reject H0 (Failed: Significant Bin Clustering)",
      "Gagal Menolak H0 (Lulus - Independensi Terjamin)": "Fail to Reject H0 (Passed: Independence Confirmed)",
      "Tolak H0 (Gagal - Terdeteksi Korelasi Serial Signifikan)": "Reject H0 (Failed: Significant Serial Correlation)",
      "Gagal Menolak H0 (Lulus - Distribusi Peluang Akurat)": "Fail to Reject H0 (Passed: Theoretical Probabilities Followed)",
      "Tolak H0 (Gagal - Pola Digit Menyimpang dari Teori)": "Reject H0 (Failed: Digit Pattern Deviates from Theory)",
      "Tolak H0 (Gagal Prasyarat Distribusi)": "Reject H0 (Failed: Distribution Precondition Failed)"
    },
    metricCritical: "Critical",
    metricPreconditionFailed: "Failed (Frequency Precondition Failed)",

    testMeta: {
      monobit: {
        name: "Frequency (Monobit) Test",
        description: "Most fundamental randomness test. Evaluates whether the proportion of 0s and 1s is evenly balanced without polarity bias.",
        nullHypothesis: "The binary sequence is uniformly random: the probability of a 1 equals the probability of a 0 (P = 0.5).",
        thresholdCriteria: "P-Value >= 0.01 (1% significance level tolerance)"
      },
      runs: {
        name: "Runs Test (Bit Oscillations)",
        description: "Analyzes the length and frequency of uninterrupted runs of identical bits (e.g. 11111 or 0000). Excessive alternation or clustering signifies non-randomness.",
        nullHypothesis: "Transitions between sequences of 0s and 1s occur naturally without rigid clustering or excessive oscillation.",
        thresholdCriteria: "P-Value >= 0.01 (Significance Level α = 1%)"
      },
      chisquare: {
        name: "Chi-Square Uniformity Test",
        description: "Verifies that all values are uniformly distributed across the entire numerical range without clustering into specific sub-intervals.",
        nullHypothesis: "Numbers are uniformly distributed across 10 discrete interval sub-bins (each bin expected to contain 10% of data).",
        thresholdCriteria: "Chi-Square Statistic <= 16.919 (Degrees of Freedom = 9, α = 0.05)"
      },
      autocorrelation: {
        name: "Autocorrelation Test (Lag-1)",
        description: "Tests statistical independence to confirm whether newly produced numbers correlate with subsequent numbers (e.g., high numbers systematically followed by low numbers).",
        nullHypothesis: "Each number occurs independently without dependency on preceding values (lag-1 serial correlation = 0).",
        thresholdCriteria: "|Z| <= 1.96 (95% Confidence Level, α = 0.05)"
      },
      poker: {
        name: "Poker Test (Digit Combinations)",
        description: "Treats the last three decimal digits of each number as a hand of poker cards, verifying whether combination frequencies match theoretical probability.",
        nullHypothesis: "Frequencies of three-digit combinations match theoretical probabilities: ~72% all distinct, ~27% one pair, ~1% three-of-a-kind.",
        thresholdCriteria: "Chi-Square Statistic <= 5.991 (Degrees of Freedom = 2, α = 0.05)"
      }
    },

    chartObservedFreq: "Observed Frequency",
    chartExpectedFreq: "Theoretical Expected Frequency",
    chartObservedCombo: "Observed Combinations",
    chartExpectedCombo: "Theoretical Expectation",
    pokerCategoryAllDiff: "All Distinct (~72%)",
    pokerCategoryOnePair: "One Pair (~27%)",
    pokerCategoryThreeKind: "Three of a Kind (~1%)",

    algoMeta: {
      mt19937: {
        name: "Mersenne Twister (MT19937)",
        shortName: "Mersenne Twister",
        category: "Modern High-Period",
        shortCategory: "Modern high-period",
        description: "Scientific simulation industry standard with massive period and 623-dimensional equidistribution.",
        flawOrCharacteristic: "Passes virtually all standard statistical tests; not cryptographically secure without additional tempering.",
        period: "2^19937 - 1",
        range: "2¹⁹⁹³⁷ - 1"
      },
      pcg32: {
        name: "PCG32 (Permuted Congruential)",
        shortName: "PCG32",
        category: "Modern High-Period",
        shortCategory: "Modern",
        description: "Modern generator pairing a 64-bit LCG with non-linear output permutation for superior speed and statistical quality.",
        flawOrCharacteristic: "Passes NIST and TestU01 BigCrush; extremely memory-efficient and resilient against linear correlations.",
        period: "2^64",
        range: "2⁶⁴"
      },
      lcg: {
        name: "Linear Congruential Generator (LCG)",
        shortName: "Linear Congruential",
        category: "Linear Congruential",
        shortCategory: "Classic",
        description: "Classic recurrence formula X_(n+1) = (aX_n + c) mod m with well-known standard computing presets.",
        flawOrCharacteristic: "Low-order bits suffer from short periodicities; highly susceptible to Marsaglia lattice effects.",
        period: "Up to m",
        range: "up to m"
      },
      randu: {
        name: "RANDU (Infamous Flawed LCG)",
        shortName: "RANDU",
        category: "Historical Educational",
        shortCategory: "Flawed (historic)",
        description: "1960s IBM LCG (a=65539, c=0, m=2^31) famous for catastrophic hyperplane collapse.",
        flawOrCharacteristic: "3D points collapse into exactly 15 parallel planar sheets, invalidating Monte Carlo simulations.",
        period: "2^29",
        range: "2²⁹"
      },
      xorshift: {
        name: "Xorshift (Marsaglia 32-bit)",
        shortName: "Xorshift",
        category: "Bit-Manipulation",
        shortCategory: "Modern, fast",
        description: "Ultra-fast generator relying solely on XOR and bit-shift instructions without arithmetic multiplication.",
        flawOrCharacteristic: "Extremely fast execution; exhibits minor linearity flaws in matrix rank binary tests.",
        period: "2^32 - 1",
        range: "2³² - 1"
      },
      ms: {
        name: "Middle-Square (von Neumann, 1949)",
        shortName: "Middle-Square",
        category: "Historical Educational",
        shortCategory: "Historic",
        description: "Historical middle-square method designed by John von Neumann for the ENIAC computer.",
        flawOrCharacteristic: "Quickly collapses into short repeating cycles or degenerates permanently into zeros (zero-loop trap).",
        period: "Variable (Very Short)",
        range: "variable"
      },
      bbs: {
        name: "Blum Blum Shub (BBS)",
        shortName: "Blum Blum Shub",
        category: "Cryptographic Foundations",
        shortCategory: "Cryptographic",
        description: "Cryptographically secure generator based on the computational hardness of integer factorization X_(n+1) = X_n^2 mod M.",
        flawOrCharacteristic: "Cryptographically secure, but substantially slower than simulation generators.",
        period: "λ(λ(M))",
        range: "λ(λ(M))"
      }
    },

    duelTitle: "Duel Comparison: Benchmark 2 PRNGs",
    duelSubtitle: "Compare statistical qualities, visual noise uniformity, and pass rates side by side.",
    duelSideA: "Side A",
    duelSideB: "Side B",
    duelSeedLabel: "Shared seed",
    duelSampleLabel: "Sample count",
    duelStartBtn: "Start Duel Comparison",
    duelRunningBtn: "Running computation...",
    duelTestsPassed: (p, t) => `${p}/${t} Tests Passed`,
    duelEntropyLabel: "Entropy:",

    eduTitle: "The Science of Chaos: Pseudo-Random Number Theory",
    eduLead1:
      "Fundamentally, digital computers operate on strictly deterministic logic: identical instructions applied to identical inputs yield identical outputs. Consequently, computers cannot generate true physical randomness without hardware entropy sensors.",
    eduLead2:
      "Instead, computer science employs Pseudorandom Number Generators (PRNGs), deterministic mathematical algorithms designed to produce number streams that are statistically indistinguishable from genuine physical noise.",
    eduSec1Title: "1. PRNG Algorithmic Taxonomy",
    eduSec2Title: "2. NIST SP 800-22 Statistical Protocols",

    aboutTitle: "About PRNG Toolkit",
    aboutDesc:
      "PRNG Toolkit is a high-performance scientific simulation and hypothesis testing suite built to evaluate pseudo-random sequence quality rigorously against NIST SP 800-22 benchmarks.",
    aboutDevTitle: "Developer",
    aboutDevName: "Benny Pepper",
    aboutDevRole: "Software Engineer & Computational Explorer",
    aboutBio:
      "Engineered with a focus on mathematical precision, multithreaded asynchronous performance, and a sterile scientific instrument design without visual distractions.",
    aboutProfileLink: "GitHub Profile",
    aboutRepoLink: "GitHub Repository",
    aboutFeaturesTitle: "Core Capabilities",
    aboutFeaturesList: [
      "Multithreaded Web Worker engine handling 100k+ sample generations with zero UI lockup.",
      "7 algorithms: Mersenne Twister, PCG32, Linear Congruential, RANDU, Xorshift, Middle-Square, and Blum Blum Shub.",
      "Formal NIST SP 800-22 hypothesis battery: Monobit, Runs, Chi-Square, Autocorrelation, and Poker tests.",
      "Dual visualizers: 2D noise bitmap and 3D Three.js Marsaglia hyperplane lattice demonstrator.",
      "Side-by-side duel comparison mode and flexible export to CSV, XLSX, and JSON."
    ],
    footerCopyright: "PRNG Toolkit: The Science of Chaos (NIST SP 800-22 Evaluation Suite)",
    footerCreatedBy: "Created by",
    footerRepoLink: "GitHub Repository",
    footerTech: "Built with Next.js 16, React 19, TypeScript & Three.js"
  }
};
