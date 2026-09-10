export type Language = "id" | "en";

export interface Translations {
  // Navigation
  brandSub: string;
  tabGenerator: string;
  tabDuel: string;
  tabEducation: string;
  tabAbout: string;
  themeToggle: string;

  // Verdict Section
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
  msDigitsLabel: string;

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
  aboutRepoLink: string;
  aboutFeaturesTitle: string;
  aboutFeaturesList: string[];
  footerCopyright: string;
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
    msDigitsLabel: "Panjang digit tengah:",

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
    footerTech: "Dibuat dengan Next.js 16, React 19, TypeScript & Three.js"
  },
  en: {
    brandSub: "NIST SP 800-22 statistical audit",
    tabGenerator: "Generator & Audit",
    tabDuel: "Duel Comparison",
    tabEducation: "Theory & Papers",
    tabAbout: "About",
    themeToggle: "Toggle theme mode",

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
    msDigitsLabel: "Middle digit extraction length:",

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
    footerTech: "Built with Next.js 16, React 19, TypeScript & Three.js"
  }
};
