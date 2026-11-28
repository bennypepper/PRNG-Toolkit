import { TestSummaryData } from "../stats/tests";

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
  verdictReady: string;
  headlinePassed: string;
  headlineFailed: string;
  headlineComputing: string;
  headlineReady: string;
  descPassed: (samples: string) => string;
  descFailed: string;
  descComputing: string;
  descReady: string;
  metaAlgo: string;
  metaSeed: string;
  metaDataset: string;
  sourceExternalDataset: string;
  btnCsv: string;
  btnXlsx: string;
  btnAuditReport: string;
  btnCancel: string;
  exportColIndex: string;
  exportColRaw: string;
  exportColNorm: string;
  exportSummaryMetric: string;
  exportSummaryValue: string;
  exportTruncatedNote: (exported: string, total: string) => string;
  readoutTotalSamples: string;
  readoutDuration: string;
  readoutEntropy: string;
  readoutEntropyMax: string;
  readoutModulus: string;
  modulusNormalized: string;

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
  paramSampleHint: string;
  btnRunAudit: string;
  btnRunning: string;
  uploadTitle: string;
  uploadSubtitle: string;
  uploadMinError: string;
  uploadEmptyError: string;
  uploadTooLargeError: string;
  uploadNegativeError: string;
  uploadNoticeColumn: (col: string, count: string) => string;
  uploadNoticeSkippedNeg: (count: number) => string;
  lcgPresetLabel: string;
  lcgMultiplier: string;
  lcgIncrement: string;
  lcgModulus: string;
  lcgErrorMultiplier: string;
  lcgErrorIncrement: string;
  lcgErrorModulus: string;
  randuZeroSeedNote: string;
  randuEvenSeedNote: string;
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
  cubeWebglFallback: string;

  // Statistical Tests
  testsHeaderTitle: string;
  testsHeaderSubtitle: string;
  testsOpenAll: string;
  testsCloseAll: string;
  testsEmpty: string;
  testPassedLabel: string;
  testFailedLabel: string;
  testNaLabel: string;
  suiteNistBadge: string;
  suiteClassicalBadge: string;
  testHypothesisHeader: string;
  testFormulaHeader: string;
  testMetricsHeader: string;
  testChartHeader: string;
  testDecisionLabel: string;
  detailsKeyMap: Record<string, string>;
  decisionMap: Record<string, string>;
  formatSummaryMetric: (data: TestSummaryData) => string;
  testMeta: Record<string, TestI18n>;

  // Charts
  chartObservedFreq: string;
  chartExpectedFreq: string;
  chartObservedCombo: string;
  chartExpectedCombo: string;
  chartScatterDataset: string;
  chartLagX: string;
  chartLagY: string;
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

function fmtP(p?: number): string {
  if (p === undefined || !Number.isFinite(p)) return "0.0000";
  return p >= 0.0001 ? p.toFixed(4) : p.toExponential(3);
}

export const TRANSLATIONS: Record<Language, Translations> = {
  id: {
    brandSub: "Audit statistik NIST SP 800-22 & klasik",
    tabGenerator: "Generator & Audit",
    tabDuel: "Komparasi Duel",
    tabEducation: "Teori & Edukasi",
    tabAbout: "Tentang",
    themeToggle: "Ganti mode tema",
    navGithubTooltip: "Repositori GitHub",

    verdictPassed: (p, t) => `${p} dari ${t} uji statistik lulus`,
    verdictFailed: (f, t) => `${f} dari ${t} uji statistik gagal`,
    verdictComputing: "Menjalankan komputasi worker...",
    verdictReady: "Siap menjalankan audit",
    headlinePassed: "Distribusi pseudo-acak ini memenuhi seluruh kriteria uji.",
    headlineFailed: "Anomali statistik atau korelasi terdeteksi pada deret ini.",
    headlineComputing: "Menjalankan baterai uji hipotesis statistik...",
    headlineReady: "Pilih algoritma dan jalankan evaluasi statistik.",
    descPassed: (samples) =>
      `Tidak ditemukan korelasi serial, bias kutub bit, penyimpangan blok, atau ketidakseragaman signifikan pada ${samples} sampel yang diuji.`,
    descFailed:
      "Pengujian mendeteksi adanya keteraturan berulang, ketimpangan frekuensi bit, atau korelasi serial non-acak.",
    descComputing:
      "Web Worker sedang memproses kalkulasi matematika dan pengujian hipotesis di latar belakang.",
    descReady:
      "Konfigurasikan parameter generator atau unggah dataset eksternal untuk memulai evaluasi.",
    metaAlgo: "Algoritma:",
    metaSeed: "Seed:",
    metaDataset: "Dataset eksternal:",
    sourceExternalDataset: "Berkas Eksternal",
    btnCsv: "CSV",
    btnXlsx: "XLSX",
    btnAuditReport: "Laporan audit",
    btnCancel: "Batalkan",
    exportColIndex: "Indeks",
    exportColRaw: "Nilai_Mentah",
    exportColNorm: "Normalisasi",
    exportSummaryMetric: "Metrik",
    exportSummaryValue: "Nilai",
    exportTruncatedNote: (exported, total) =>
      `Ekspor spreadsheet dibatasi ${exported} baris pertama dari ${total} total sampel.`,
    readoutTotalSamples: "Total sampel",
    readoutDuration: "Durasi komputasi",
    readoutEntropy: "Entropi Shannon",
    readoutEntropyMax: "maks 8.0",
    readoutModulus: "Modulus operasi",
    modulusNormalized: "Float [0, 1)",

    stageStarting: "Memulai worker...",
    stageUploading: "Memproses dataset eksternal...",
    stageGenerating: "Menghasilkan deret pseudo-acak...",
    stageAuditing: "Menjalankan 7 uji hipotesis statistik...",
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
    paramSampleHint: "Rentang valid: 100 hingga 200.000 sampel.",
    btnRunAudit: "Jalankan generasi & audit statistik",
    btnRunning: "Memproses komputasi worker...",
    uploadTitle: "Pilih Berkas CSV atau TXT",
    uploadSubtitle:
      "Satu angka per baris, nilai dipisah koma, atau hasil ekspor CSV PRNG Toolkit (minimal 100 sampel, maks 10 MB)",
    uploadMinError: "Dataset harus memiliki minimal 100 angka non-negatif untuk uji statistik.",
    uploadEmptyError: "Berkas kosong atau tidak dapat dibaca.",
    uploadTooLargeError: "Ukuran berkas melebihi batas maksimum 10 MB.",
    uploadNegativeError: "Dataset hanya berisi nilai negatif. Gunakan angka non-negatif atau float [0, 1).",
    uploadNoticeColumn: (col, count) => `Kolom "${col}" terdeteksi (${count} sampel dimuat).`,
    uploadNoticeSkippedNeg: (count) => `${count} nilai negatif dilewati saat pemrosesan.`,
    lcgPresetLabel: "Preset parameter:",
    lcgMultiplier: "Pengali (a)",
    lcgIncrement: "Penambahan (c)",
    lcgModulus: "Modulus (m)",
    lcgErrorMultiplier: "Pengali (a) harus bilangan bulat >= 1.",
    lcgErrorIncrement: "Penambahan (c) harus bilangan bulat >= 0.",
    lcgErrorModulus: "Modulus (m) harus bilangan bulat antara 2 dan 2^53 - 1.",
    randuZeroSeedNote:
      "Peringatan: Seed 0 pada RANDU (c = 0) akan menghasilkan deret nol permanen. Gunakan seed ganjil non-nol (mis. 1 atau 43).",
    randuEvenSeedNote:
      "Catatan: Seed genap pada RANDU membuat seluruh luaran bernilai genap (bit LSB selalu 0) dan memangkas periode. Coba seed ganjil (mis. 43) untuk periode penuh 2^29.",
    msDigitsLabel: "Panjang digit tengah:",
    msDigitsUnit: (d) => `${d} Digit`,

    noiseTitle: "Visualisasi noise bitmap 2D",
    noiseSubtitle: (mode, res) =>
      `${mode} (${res}x${res}) pemetaan kerapatan nilai dan bit untuk mendeteksi artefak visual.`,
    noiseModeGrayscale: "Grayscale",
    noiseModeBinary: "Biner",
    noiseBtnToggle: (curr) => `Mode: ${curr === "grayscale" ? "Biner" : "Grayscale"}`,
    noiseCaption:
      "Generator berkualitas seperti MT19937 dan PCG32 menghasilkan tekstur statis murni tanpa pola teratur. Generator lemah seperti Middle-Square dapat menampilkan blok beku atau pola repetitif.",
    cubeTitle: "Kubus hiperplanar 3D",
    cubeSubtitle: "Kisi Marsaglia: plot triplet koordinat (Xn, Xn+1, Xn+2), Teorema Marsaglia (1968).",
    cubeHint: "Geser mouse atau sentuh untuk memutar sudut pandang 3D",
    cubeAutoRotate: (on) => `Auto-putar: ${on ? "ON" : "OFF"}`,
    cubeMarsagliaAngle: "Sudut Marsaglia",
    cubeReset: "Reset",
    cubeCaption:
      "Generator modern seperti PCG32 dan MT19937 mengisi ruang secara seragam. Pada RANDU, klik Sudut Marsaglia untuk melihat seluruh titik terperangkap dalam 15 bidang datar paralel.",
    cubeWebglFallback:
      "Konteks WebGL tidak tersedia pada peramban ini. Visualisasi 2D dan seluruh uji statistik tetap berjalan penuh.",

    testsHeaderTitle: "Rincian pengujian hipotesis statistik",
    testsHeaderSubtitle:
      "4 uji NIST SP 800-22 (alpha = 0.01) + 3 uji simulasi klasik (alpha = 0.05). Klik baris untuk melihat formula, metrik, dan grafik.",
    testsOpenAll: "Buka semua",
    testsCloseAll: "Tutup semua",
    testsEmpty: "Belum ada hasil uji statistik yang tersedia.",
    testPassedLabel: "LULUS",
    testFailedLabel: "GAGAL",
    testNaLabel: "N/A",
    suiteNistBadge: "NIST SP 800-22",
    suiteClassicalBadge: "Klasik",
    testHypothesisHeader: "Hipotesis Nol (H0) & Kriteria Ambang",
    testFormulaHeader: "Formulasi Matematis",
    testMetricsHeader: "Rincian Metrik Terkalkulasi",
    testChartHeader: "Visualisasi Distribusi",
    testDecisionLabel: "Keputusan Uji",

    detailsKeyMap: {
      analyzedBits: "Total Bit Dianalisis",
      observedOnes: "Bit 1 Terobservasi",
      observedZeroes: "Bit 0 Terobservasi",
      snStatistic: "Statistik |Sn|",
      pValue: "P-Value",
      blockSizeBits: "Ukuran Blok (M)",
      blockCount: "Jumlah Blok (N)",
      chiSquareStat: "Statistik Chi-Square",
      detectedRuns: "Jumlah Runs Terdeteksi (Vn)",
      expectedRuns: "Ekspektasi Teoretis Runs",
      proportionDeviation: "Deviasi Proporsi |pi - 0.5|",
      maxPreconditionBound: "Batas Prasyarat (2 / sqrt(n))",
      maxExcursion: "Ekskursi Maksimum (z)",
      finalDrift: "Deviasi Akhir (Sn)",
      criticalThreshold: "Nilai Kritis Ambang Batas",
      perBinExpectation: "Ekspektasi Tiap Partisi",
      zScoreStat: "Statistik Z-Score",
      pearsonR1: "Korelasi Lag-1 Pearson (r1)",
      criticalBound: "Ambang Batas Kritis",
      pokerAllDistinct: "Semua Beda (Obs / Teori)",
      pokerOnePair: "Satu Pasang (Obs / Teori)",
      pokerThreeKind: "Tiga Sejenis (Obs / Teori)",
      minRequiredBits: "Minimal Bit Dibutuhkan",
      minRequiredSamples: "Minimal Sampel Dibutuhkan",
      sampleCount: "Jumlah Sampel"
    },
    decisionMap: {
      monobitPass: "Gagal Menolak H0 (Lulus: Proporsi bit 0 dan 1 seimbang)",
      monobitFail: "Tolak H0 (Gagal: Proporsi bit timpang)",
      blockFrequencyPass: "Gagal Menolak H0 (Lulus: Kepadatan bit blok seragam)",
      blockFrequencyFail: "Tolak H0 (Gagal: Terdeteksi bias lokal pada blok bit)",
      runsPass: "Gagal Menolak H0 (Lulus: Pola osilasi bit wajar)",
      runsFail: "Tolak H0 (Gagal: Pergantian bit terlalu kaku atau bergerombol)",
      runsPreconditionFail: "Tolak H0 (Gagal: Prasyarat proporsi Monobit tidak terpenuhi)",
      cusumPass: "Gagal Menolak H0 (Lulus: Jalan acak biner bebas drift signifikan)",
      cusumFail: "Tolak H0 (Gagal: Ekskursi kumulatif menunjukkan drift terstruktur)",
      chiSquarePass: "Gagal Menolak H0 (Lulus: Distribusi seragam di 10 partisi)",
      chiSquareFail: "Tolak H0 (Gagal: Penumpukan nilai signifikan terdeteksi)",
      autocorrPass: "Gagal Menolak H0 (Lulus: Independensi serial lag-1 terjaga)",
      autocorrFail: "Tolak H0 (Gagal: Korelasi serial lag-1 signifikan terdeteksi)",
      autocorrConstantFail: "Tolak H0 (Gagal: Deret konstan dengan varians nol)",
      pokerPass: "Gagal Menolak H0 (Lulus: Kombinasi digit mematuhi peluang teoretis)",
      pokerFail: "Tolak H0 (Gagal: Pola kombinasi 3 digit menyimpang dari teori)",
      naInsufficientBits: "Tidak Dapat Dievaluasi (Jumlah bit kurang dari batas minimum)",
      naInsufficientSamples: "Tidak Dapat Dievaluasi (Jumlah sampel kurang dari batas minimum)"
    },
    formatSummaryMetric: (d) => {
      switch (d.kind) {
        case "monobit":
          return `P-Val: ${fmtP(d.pValue)} (${(d.onesPct ?? 0).toFixed(1)}% bit 1)`;
        case "blockFrequency":
          return `P-Val: ${fmtP(d.pValue)} (${d.blockCount ?? 0} blok x ${d.blockSize ?? 0} bit)`;
        case "runs":
          return `P-Val: ${fmtP(d.pValue)} (${(d.runsCount ?? 0).toLocaleString()} runs)`;
        case "runsPreconditionFailed":
          return "Gagal (Prasyarat Proporsi Gagal)";
        case "cusum":
          return `P-Val: ${fmtP(d.pValue)} (z = ${(d.maxExcursion ?? 0).toLocaleString()})`;
        case "chisquare":
          return `Chi2 = ${(d.chiSquare ?? 0).toFixed(2)} (Kritis: ${d.criticalValue ?? 16.919})`;
        case "autocorrelation":
          return `Z = ${(d.zScore ?? 0).toFixed(3)} (|Z| <= 1.96)`;
        case "autocorrelationConstant":
          return "Gagal (Deret Konstan)";
        case "poker":
          return `Chi2 = ${(d.chiSquare ?? 0).toFixed(2)} (Kritis: ${d.criticalValue ?? 5.9915})`;
        case "insufficientBits":
          return `N/A (<${d.minRequired ?? 100} bit)`;
        case "insufficientSamples":
          return `N/A (<${d.minRequired ?? 100} sampel)`;
      }
    },

    testMeta: {
      monobit: {
        name: "Frequency (Monobit) Test",
        description:
          "Uji NIST SP 800-22 (Bagian 2.1). Menilai apakah rasio bit 0 dan bit 1 seimbang mendekati 50:50 secara global.",
        nullHypothesis:
          "Deret biner acak seragam: probabilitas munculnya bit 1 sama dengan bit 0 (P = 0.5).",
        thresholdCriteria: "P-Value >= 0.01 (NIST SP 800-22, alpha = 0.01)"
      },
      blockFrequency: {
        name: "Block Frequency Test",
        description:
          "Uji NIST SP 800-22 (Bagian 2.2). Memeriksa keseimbangan proporsi bit 1 di dalam setiap blok berurutan berukuran M bit.",
        nullHypothesis:
          "Proporsi bit 1 di dalam setiap blok M-bit terdistribusi seragam di sekitar 0.5 tanpa bias lokal.",
        thresholdCriteria: "P-Value >= 0.01 (NIST SP 800-22, alpha = 0.01)"
      },
      runs: {
        name: "Runs Test (Osilasi Bit)",
        description:
          "Uji NIST SP 800-22 (Bagian 2.3). Menganalisis frekuensi pergantian rangkaian bit identik untuk mendeteksi pengelompokan atau osilasi kaku.",
        nullHypothesis:
          "Pergantian antara untaian bit 0 dan 1 berlangsung alamiah sesuai proses Bernoulli independen.",
        thresholdCriteria: "P-Value >= 0.01 serta prasyarat |pi - 0.5| < 2 / sqrt(n) (alpha = 0.01)"
      },
      cusum: {
        name: "Cumulative Sums (Cusum) Test",
        description:
          "Uji NIST SP 800-22 (Bagian 2.13). Mengukur simpangan maksimum jalan acak kumulatif untuk menangkap drift awal atau akhir deret.",
        nullHypothesis:
          "Ekskursi maksimum jumlah kumulatif (+1/-1) tidak melebihi batas fluktuasi jalan acak murni.",
        thresholdCriteria: "P-Value >= 0.01 (NIST SP 800-22, alpha = 0.01)"
      },
      chisquare: {
        name: "Chi-Square Uniformity Test",
        description:
          "Uji keseragaman klasik pada 10 partisi interval [0, 1) untuk memastikan distribusi merata tanpa penumpukan.",
        nullHypothesis:
          "Bilangan ternormalisasi terdistribusi seragam di 10 subdivisi interval (masing-masing 10% sampel).",
        thresholdCriteria: "Chi2 <= 16.919 (df = 9, alpha = 0.05)"
      },
      autocorrelation: {
        name: "Serial Autocorrelation (Lag-1)",
        description:
          "Uji independensi serial Pearson lag-1 antara elemen X(i) dan X(i+1) beserta grafik pencar lag-1.",
        nullHypothesis:
          "Tidak terdapat korelasi linear antara nilai berurutan X(i) dan X(i+1) (r1 = 0).",
        thresholdCriteria: "|Z| <= 1.96 dengan Z = r1 * sqrt(n) (alpha = 0.05)"
      },
      poker: {
        name: "Poker Test (Kombinasi 3 Digit)",
        description:
          "Uji klasik Knuth/Banks-Carson yang mengevaluasi kombinasi 3 digit desimal terdepan terhadap peluang multinomial teoretis.",
        nullHypothesis:
          "Frekuensi 3 digit mengikuti peluang teoretis: 72% semua beda, 27% satu pasang, 1% tiga sejenis.",
        thresholdCriteria: "Chi2 <= 5.9915 (df = 2, alpha = 0.05)"
      }
    },

    chartObservedFreq: "Frekuensi Terobservasi",
    chartExpectedFreq: "Ekspektasi Teoretis",
    chartObservedCombo: "Kombinasi Terobservasi",
    chartExpectedCombo: "Ekspektasi Teoretis",
    chartScatterDataset: "Pasangan Berurutan (Xi, Xi+1)",
    chartLagX: "Xi (Ternormalisasi)",
    chartLagY: "Xi+1 (Ternormalisasi)",
    pokerCategoryAllDiff: "Semua Beda (72%)",
    pokerCategoryOnePair: "Satu Pasang (27%)",
    pokerCategoryThreeKind: "Tiga Sejenis (1%)",

    algoMeta: {
      mt19937: {
        name: "Mersenne Twister (MT19937)",
        shortName: "Mersenne Twister",
        category: "Modern Berperiode Tinggi",
        shortCategory: "Modern periode-tinggi",
        description:
          "Algoritma standar industri simulasi ilmiah dengan periode masif dan ekuidistribusi 623 dimensi.",
        flawOrCharacteristic:
          "Lulus uji statistik standar; tidak aman untuk kriptografi karena state internal dapat dipulihkan dari 624 luaran.",
        period: "2^19937 - 1",
        range: "2^19937 - 1"
      },
      pcg32: {
        name: "PCG32 (Permuted Congruential)",
        shortName: "PCG32",
        category: "Modern Berperiode Tinggi",
        shortCategory: "Modern",
        description:
          "Generator modern yang memadukan LCG 64-bit dengan permutasi keluaran non-linier XSH-RR.",
        flawOrCharacteristic:
          "Lulus baterai TestU01 BigCrush dengan jejak memori sangat kecil dan tahan korelasi linear.",
        period: "2^64",
        range: "2^64"
      },
      lcg: {
        name: "Linear Congruential Generator (LCG)",
        shortName: "Linear Congruential",
        category: "Kongruensial Linier",
        shortCategory: "Klasik",
        description:
          "Formula rekursif klasik X_(n+1) = (aX_n + c) mod m dengan preset pustaka komputasi ternama.",
        flawOrCharacteristic:
          "Bit orde rendah memiliki periodisitas pendek pada modulus pangkat dua; rentan pola kisi Marsaglia.",
        period: "Hingga m",
        range: "hingga m"
      },
      randu: {
        name: "RANDU (LCG Cacat Historis)",
        shortName: "RANDU",
        category: "Edukasi Historis",
        shortCategory: "Cacat (historis)",
        description:
          "LCG tahun 1960-an buatan IBM (a=65539, c=0, m=2^31) yang terkenal karena cacat hiperplanar berat.",
        flawOrCharacteristic:
          "Titik-titik 3D terperangkap hanya dalam 15 bidang datar; memerlukan seed ganjil non-nol untuk periode 2^29.",
        period: "2^29",
        range: "2^29"
      },
      xorshift: {
        name: "Xorshift (Marsaglia 32-bit)",
        shortName: "Xorshift",
        category: "Manipulasi Bit",
        shortCategory: "Modern, cepat",
        description:
          "Generator ultra-cepat berbasis operasi XOR dan bit-shift tanpa perkalian numerik.",
        flawOrCharacteristic:
          "Sangat cepat dieksekusi prosesor; menunjukkan linearitas GF(2) pada uji bobot matriks biner.",
        period: "2^32 - 1",
        range: "2^32 - 1"
      },
      ms: {
        name: "Middle-Square (von Neumann, 1949)",
        shortName: "Middle-Square",
        category: "Edukasi Historis",
        shortCategory: "Historis",
        description: "Metode kuadrat tengah historis oleh John von Neumann untuk komputer ENIAC.",
        flawOrCharacteristic:
          "Cenderung cepat jatuh ke dalam siklus berulang pendek atau titik nol permanen (zero-loop trap).",
        period: "Variabel (Pendek)",
        range: "variabel"
      },
      bbs: {
        name: "Blum Blum Shub (BBS)",
        shortName: "Blum Blum Shub",
        category: "Fondasi Kriptografi",
        shortCategory: "Kriptografis",
        description:
          "Generator residu kuadratik X_(n+1) = X_n^2 mod M menggunakan dua prima Blum aman 64-bit terverifikasi (modulus demonstrasi 128-bit).",
        flawOrCharacteristic:
          "Keamanan tereduksi ke kekerasan faktorisasi semiprime; modulus 128-bit dipakai untuk simulasi cepat di peramban (produksi membutuhkan >= 2048-bit).",
        period: "lambda(lambda(M))",
        range: "safe 128-bit M"
      }
    },

    duelTitle: "Komparasi Duel: Evaluasi Komparatif 2 PRNG",
    duelSubtitle:
      "Bandingkan perilaku acak, integritas visual 2D noise, dan 7 uji statistik secara paralel pada Web Worker terpisah.",
    duelSideA: "Sisi A",
    duelSideB: "Sisi B",
    duelSeedLabel: "Seed bersama",
    duelSampleLabel: "Jumlah sampel",
    duelStartBtn: "Mulai Uji Duel",
    duelRunningBtn: "Menjalankan worker...",
    duelTestsPassed: (p, t) => `${p}/${t} Uji Lolos`,
    duelEntropyLabel: "Entropi:",

    aboutTitle: "Tentang PRNG Toolkit",
    aboutDesc:
      "PRNG Toolkit adalah laboratorium simulasi dan audit statistik komputasi berkinerja tinggi untuk mengevaluasi kualitas generator bilangan pseudo-acak menggunakan uji inti NIST SP 800-22 dan protokol statistik klasik.",
    aboutDevTitle: "Pengembang",
    aboutDevName: "Benny Pepper",
    aboutDevRole: "Software Engineer & Computational Explorer",
    aboutBio:
      "Dibangun dengan fokus pada presisi matematis, performa Web Worker asinkron, dan desain antarmuka instrumen ilmiah yang bersih tanpa distraksi visual.",
    aboutProfileLink: "Profil GitHub",
    aboutRepoLink: "Repositori GitHub",
    aboutFeaturesTitle: "Kapabilitas Utama",
    aboutFeaturesList: [
      "Arsitektur Web Worker multithreaded untuk komputasi ratusan ribu bilangan tanpa memblokir antarmuka.",
      "7 algoritma PRNG: Mersenne Twister (terverifikasi vektor C++ std::mt19937), PCG32, LCG, RANDU, Xorshift32, Middle-Square, dan Blum Blum Shub (prima Blum aman 64-bit).",
      "7 uji hipotesis statistik: 4 uji NIST SP 800-22 (Monobit, Block Frequency, Runs, Cumulative Sums) dan 3 uji klasik (Chi-Square, Autokorelasi Pearson Lag-1, Poker 3-Digit) plus Entropi Shannon.",
      "Visualisasi dual-viewport: kanvas noise 2D (Grayscale & Biner) dan kubus kisi hiperplanar 3D Three.js untuk demonstrasi Teorema Marsaglia.",
      "Mode komparasi duel paralel di Web Worker serta ekspor data ke format CSV, XLSX (OOXML), dan JSON."
    ],
    footerCopyright: "PRNG Toolkit: The Science of Chaos (NIST SP 800-22 & Classical Audit Suite)",
    footerCreatedBy: "Dikembangkan oleh",
    footerRepoLink: "Repositori GitHub",
    footerTech: "Dibuat dengan Next.js 16, React 19, TypeScript & Three.js"
  },
  en: {
    brandSub: "NIST SP 800-22 & classical statistical audit",
    tabGenerator: "Generator & Audit",
    tabDuel: "Duel Comparison",
    tabEducation: "Theory & Papers",
    tabAbout: "About",
    themeToggle: "Toggle theme mode",
    navGithubTooltip: "GitHub Repository",

    verdictPassed: (p, t) => `${p} of ${t} statistical tests passed`,
    verdictFailed: (f, t) => `${f} of ${t} statistical tests failed`,
    verdictComputing: "Worker computation in progress...",
    verdictReady: "Ready to run audit",
    headlinePassed: "This pseudo-random sequence passes all statistical criteria.",
    headlineFailed: "Statistical anomalies or correlations detected in this sequence.",
    headlineComputing: "Executing statistical hypothesis testing suite...",
    headlineReady: "Select an algorithm and execute a statistical audit.",
    descPassed: (samples) =>
      `No significant serial correlations, bit polarity bias, block anomalies, or distribution skew were detected across ${samples} evaluated samples.`,
    descFailed:
      "Tests detected recurring patterns, bit frequency imbalances, local block drift, or significant serial correlation.",
    descComputing:
      "The dedicated Web Worker is performing numerical generation and hypothesis testing in the background.",
    descReady:
      "Configure generator parameters or upload an external dataset to start statistical evaluation.",
    metaAlgo: "Algorithm:",
    metaSeed: "Seed:",
    metaDataset: "External dataset:",
    sourceExternalDataset: "External File",
    btnCsv: "CSV",
    btnXlsx: "XLSX",
    btnAuditReport: "Audit report",
    btnCancel: "Cancel",
    exportColIndex: "Index",
    exportColRaw: "Raw_Value",
    exportColNorm: "Normalized_Value",
    exportSummaryMetric: "Metric",
    exportSummaryValue: "Value",
    exportTruncatedNote: (exported, total) =>
      `Spreadsheet export includes the first ${exported} of ${total} samples.`,
    readoutTotalSamples: "Total samples",
    readoutDuration: "Execution time",
    readoutEntropy: "Shannon entropy",
    readoutEntropyMax: "max 8.0",
    readoutModulus: "Operating modulus",
    modulusNormalized: "Float [0, 1)",

    stageStarting: "Initializing worker...",
    stageUploading: "Processing external dataset...",
    stageGenerating: "Generating pseudo-random sequence...",
    stageAuditing: "Running 7 statistical hypothesis tests...",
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
    paramSampleHint: "Valid range: 100 to 200,000 samples.",
    btnRunAudit: "Run generation & statistical audit",
    btnRunning: "Computing on Web Worker...",
    uploadTitle: "Choose CSV or TXT File",
    uploadSubtitle:
      "One number per line, comma-separated values, or re-imported PRNG Toolkit CSV (min 100 samples, max 10 MB)",
    uploadMinError: "The dataset must contain at least 100 valid non-negative numbers.",
    uploadEmptyError: "The file is empty or could not be read.",
    uploadTooLargeError: "File exceeds the 10 MB maximum upload limit.",
    uploadNegativeError: "Dataset contains only negative numbers. Provide non-negative values or [0, 1) floats.",
    uploadNoticeColumn: (col, count) => `Detected "${col}" column (${count} samples loaded).`,
    uploadNoticeSkippedNeg: (count) => `Skipped ${count} negative value(s) during parsing.`,
    lcgPresetLabel: "Parameter presets:",
    lcgMultiplier: "Multiplier (a)",
    lcgIncrement: "Increment (c)",
    lcgModulus: "Modulus (m)",
    lcgErrorMultiplier: "Multiplier (a) must be an integer >= 1.",
    lcgErrorIncrement: "Increment (c) must be an integer >= 0.",
    lcgErrorModulus: "Modulus (m) must be an integer between 2 and 2^53 - 1.",
    randuZeroSeedNote:
      "Warning: Seed 0 in RANDU (c = 0) produces an all-zero stream. Use an odd non-zero seed (e.g., 1 or 43).",
    randuEvenSeedNote:
      "Note: Even seeds in RANDU force every output to be even (LSB = 0) and reduce the period. Try an odd seed (e.g., 43) for full period 2^29.",
    msDigitsLabel: "Middle digit extraction length:",
    msDigitsUnit: (d) => `${d} Digits`,

    noiseTitle: "2D bitmap noise visualizer",
    noiseSubtitle: (mode, res) =>
      `${mode} (${res}x${res}) value and bit-density mapping to reveal visual artifacts.`,
    noiseModeGrayscale: "Grayscale",
    noiseModeBinary: "Binary",
    noiseBtnToggle: (curr) => `Mode: ${curr === "grayscale" ? "Binary" : "Grayscale"}`,
    noiseCaption:
      "High-quality generators such as MT19937 and PCG32 produce uniform white noise without periodicity. Weak generators such as Middle-Square expose frozen blocks or repeating stripes.",
    cubeTitle: "3D hyperplane lattice cube",
    cubeSubtitle: "Marsaglia lattice: coordinate triplet plot (Xn, Xn+1, Xn+2), Marsaglia Theorem (1968).",
    cubeHint: "Click or touch and drag to rotate the 3D unit cube",
    cubeAutoRotate: (on) => `Auto-rotate: ${on ? "ON" : "OFF"}`,
    cubeMarsagliaAngle: "Marsaglia View",
    cubeReset: "Reset",
    cubeCaption:
      "Modern generators like PCG32 and MT19937 fill the unit cube uniformly. On RANDU, click Marsaglia View to align edge-on with its 15 parallel planar sheets.",
    cubeWebglFallback:
      "WebGL context is unavailable in this browser. The 2D visualizer and full statistical test suite remain active.",

    testsHeaderTitle: "Statistical hypothesis testing breakdown",
    testsHeaderSubtitle:
      "4 NIST SP 800-22 bit tests (alpha = 0.01) + 3 classical simulation tests (alpha = 0.05). Click any row to inspect formulas, metrics, and charts.",
    testsOpenAll: "Expand all",
    testsCloseAll: "Collapse all",
    testsEmpty: "No statistical test results available yet.",
    testPassedLabel: "PASS",
    testFailedLabel: "FAIL",
    testNaLabel: "N/A",
    suiteNistBadge: "NIST SP 800-22",
    suiteClassicalBadge: "Classical",
    testHypothesisHeader: "Null Hypothesis (H0) & Critical Thresholds",
    testFormulaHeader: "Mathematical Formulation",
    testMetricsHeader: "Calculated Metrics Breakdown",
    testChartHeader: "Distribution Visualization",
    testDecisionLabel: "Test Decision",

    detailsKeyMap: {
      analyzedBits: "Total Bits Evaluated",
      observedOnes: "Observed Bit 1s",
      observedZeroes: "Observed Bit 0s",
      snStatistic: "|Sn| Statistic",
      pValue: "P-Value",
      blockSizeBits: "Block Size (M)",
      blockCount: "Number of Blocks (N)",
      chiSquareStat: "Chi-Square Statistic",
      detectedRuns: "Detected Runs (Vn)",
      expectedRuns: "Theoretical Expected Runs",
      proportionDeviation: "Proportion Deviation |pi - 0.5|",
      maxPreconditionBound: "Precondition Bound (2 / sqrt(n))",
      maxExcursion: "Maximum Excursion (z)",
      finalDrift: "Final Cumulative Drift (Sn)",
      criticalThreshold: "Critical Threshold Value",
      perBinExpectation: "Per-Bin Expectation",
      zScoreStat: "Z-Score Statistic",
      pearsonR1: "Pearson Lag-1 Correlation (r1)",
      criticalBound: "Critical Threshold",
      pokerAllDistinct: "All Distinct (Obs / Exp)",
      pokerOnePair: "One Pair (Obs / Exp)",
      pokerThreeKind: "Three of a Kind (Obs / Exp)",
      minRequiredBits: "Minimum Required Bits",
      minRequiredSamples: "Minimum Required Samples",
      sampleCount: "Sample Count"
    },
    decisionMap: {
      monobitPass: "Fail to Reject H0 (Passed: Balanced 0/1 bit proportion)",
      monobitFail: "Reject H0 (Failed: Biased bit proportion)",
      blockFrequencyPass: "Fail to Reject H0 (Passed: Uniform block bit density)",
      blockFrequencyFail: "Reject H0 (Failed: Localized bias detected across bit blocks)",
      runsPass: "Fail to Reject H0 (Passed: Natural bit oscillation)",
      runsFail: "Reject H0 (Failed: Excessive clustering or rigid alternation)",
      runsPreconditionFail: "Reject H0 (Failed: Monobit proportion precondition not met)",
      cusumPass: "Fail to Reject H0 (Passed: No significant cumulative drift)",
      cusumFail: "Reject H0 (Failed: Excessive random-walk excursion detected)",
      chiSquarePass: "Fail to Reject H0 (Passed: Uniform 10-bin distribution)",
      chiSquareFail: "Reject H0 (Failed: Significant bin clustering detected)",
      autocorrPass: "Fail to Reject H0 (Passed: Lag-1 serial independence confirmed)",
      autocorrFail: "Reject H0 (Failed: Significant lag-1 serial correlation detected)",
      autocorrConstantFail: "Reject H0 (Failed: Constant zero-variance sequence)",
      pokerPass: "Fail to Reject H0 (Passed: 3-digit hand probabilities follow theory)",
      pokerFail: "Reject H0 (Failed: 3-digit hand distribution deviates from theory)",
      naInsufficientBits: "Not Applicable (Bit length below minimum threshold)",
      naInsufficientSamples: "Not Applicable (Sample size below minimum threshold)"
    },
    formatSummaryMetric: (d) => {
      switch (d.kind) {
        case "monobit":
          return `P-Val: ${fmtP(d.pValue)} (${(d.onesPct ?? 0).toFixed(1)}% ones)`;
        case "blockFrequency":
          return `P-Val: ${fmtP(d.pValue)} (${d.blockCount ?? 0} blocks x ${d.blockSize ?? 0}b)`;
        case "runs":
          return `P-Val: ${fmtP(d.pValue)} (${(d.runsCount ?? 0).toLocaleString()} runs)`;
        case "runsPreconditionFailed":
          return "Failed (Frequency Precondition)";
        case "cusum":
          return `P-Val: ${fmtP(d.pValue)} (z = ${(d.maxExcursion ?? 0).toLocaleString()})`;
        case "chisquare":
          return `Chi2 = ${(d.chiSquare ?? 0).toFixed(2)} (Critical: ${d.criticalValue ?? 16.919})`;
        case "autocorrelation":
          return `Z = ${(d.zScore ?? 0).toFixed(3)} (|Z| <= 1.96)`;
        case "autocorrelationConstant":
          return "Failed (Constant Sequence)";
        case "poker":
          return `Chi2 = ${(d.chiSquare ?? 0).toFixed(2)} (Critical: ${d.criticalValue ?? 5.9915})`;
        case "insufficientBits":
          return `N/A (<${d.minRequired ?? 100} bits)`;
        case "insufficientSamples":
          return `N/A (<${d.minRequired ?? 100} samples)`;
      }
    },

    testMeta: {
      monobit: {
        name: "Frequency (Monobit) Test",
        description:
          "NIST SP 800-22 Section 2.1. Evaluates whether the global proportion of 0s and 1s conforms to the 50:50 equilibrium.",
        nullHypothesis:
          "The binary sequence is uniformly random: P(bit = 1) = P(bit = 0) = 0.5.",
        thresholdCriteria: "P-Value >= 0.01 (NIST SP 800-22, alpha = 0.01)"
      },
      blockFrequency: {
        name: "Block Frequency Test",
        description:
          "NIST SP 800-22 Section 2.2. Tests whether the proportion of 1s inside consecutive M-bit blocks remains centered around 0.5.",
        nullHypothesis:
          "The frequency of 1-bits within each M-bit sub-block is uniform without localized bias.",
        thresholdCriteria: "P-Value >= 0.01 (NIST SP 800-22, alpha = 0.01)"
      },
      runs: {
        name: "Runs Test (Bit Oscillations)",
        description:
          "NIST SP 800-22 Section 2.3. Analyzes uninterrupted runs of identical bits to detect clustering or overly rigid alternation.",
        nullHypothesis:
          "Transitions between 0-runs and 1-runs match an independent Bernoulli bit process.",
        thresholdCriteria: "P-Value >= 0.01 and |pi - 0.5| < 2 / sqrt(n) (alpha = 0.01)"
      },
      cusum: {
        name: "Cumulative Sums (Cusum) Test",
        description:
          "NIST SP 800-22 Section 2.13. Measures the maximum excursion of the +/-1 cumulative random walk to catch early or late drift.",
        nullHypothesis:
          "The maximum cumulative partial sum excursion stays consistent with a symmetric random walk.",
        thresholdCriteria: "P-Value >= 0.01 (NIST SP 800-22, alpha = 0.01)"
      },
      chisquare: {
        name: "Chi-Square Uniformity Test",
        description:
          "Classical 10-bin goodness-of-fit test across [0, 1) verifying uniform coverage without interval clustering.",
        nullHypothesis:
          "Normalized outputs are uniformly distributed across 10 equal sub-intervals (10% expected per bin).",
        thresholdCriteria: "Chi2 <= 16.919 (df = 9, alpha = 0.05)"
      },
      autocorrelation: {
        name: "Serial Autocorrelation (Lag-1)",
        description:
          "Classical Pearson lag-1 serial correlation test between adjacent samples X(i) and X(i+1), paired with a lag-1 scatter plot.",
        nullHypothesis:
          "Adjacent outputs X(i) and X(i+1) are linearly uncorrelated (r1 = 0).",
        thresholdCriteria: "|Z| <= 1.96 where Z = r1 * sqrt(n) (alpha = 0.05)"
      },
      poker: {
        name: "Poker Test (3-Digit Hands)",
        description:
          "Classical Knuth/Banks-Carson test evaluating 3-digit hands from normalized [0, 1) values against multinomial expectations.",
        nullHypothesis:
          "Three-digit combinations follow theoretical probabilities: 72% all distinct, 27% one pair, 1% three of a kind.",
        thresholdCriteria: "Chi2 <= 5.9915 (df = 2, alpha = 0.05)"
      }
    },

    chartObservedFreq: "Observed Frequency",
    chartExpectedFreq: "Theoretical Expected Frequency",
    chartObservedCombo: "Observed Combinations",
    chartExpectedCombo: "Theoretical Expectation",
    chartScatterDataset: "Consecutive Pairs (Xi, Xi+1)",
    chartLagX: "Xi (Normalized)",
    chartLagY: "Xi+1 (Normalized)",
    pokerCategoryAllDiff: "All Distinct (72%)",
    pokerCategoryOnePair: "One Pair (27%)",
    pokerCategoryThreeKind: "Three of a Kind (1%)",

    algoMeta: {
      mt19937: {
        name: "Mersenne Twister (MT19937)",
        shortName: "Mersenne Twister",
        category: "Modern High-Period",
        shortCategory: "Modern high-period",
        description:
          "Scientific simulation industry standard with massive period and 623-dimensional equidistribution.",
        flawOrCharacteristic:
          "Passes standard statistical suites; not cryptographically secure because internal state can be recovered from 624 outputs.",
        period: "2^19937 - 1",
        range: "2^19937 - 1"
      },
      pcg32: {
        name: "PCG32 (Permuted Congruential)",
        shortName: "PCG32",
        category: "Modern High-Period",
        shortCategory: "Modern",
        description:
          "Modern generator pairing a 64-bit LCG with non-linear XSH-RR output permutation for superior speed and quality.",
        flawOrCharacteristic:
          "Passes TestU01 BigCrush with a compact 64-bit state and strong resistance against linear correlations.",
        period: "2^64",
        range: "2^64"
      },
      lcg: {
        name: "Linear Congruential Generator (LCG)",
        shortName: "Linear Congruential",
        category: "Linear Congruential",
        shortCategory: "Classic",
        description:
          "Classic recurrence formula X_(n+1) = (aX_n + c) mod m with well-known standard library presets.",
        flawOrCharacteristic:
          "Low-order bits suffer short periodicities for power-of-two moduli; susceptible to Marsaglia lattice effects.",
        period: "Up to m",
        range: "up to m"
      },
      randu: {
        name: "RANDU (Infamous Flawed LCG)",
        shortName: "RANDU",
        category: "Historical Educational",
        shortCategory: "Flawed (historic)",
        description:
          "1960s IBM LCG (a=65539, c=0, m=2^31) famous for catastrophic 3D hyperplane collapse.",
        flawOrCharacteristic:
          "3D triplets collapse onto exactly 15 parallel planar sheets; requires an odd non-zero seed for full 2^29 period.",
        period: "2^29",
        range: "2^29"
      },
      xorshift: {
        name: "Xorshift (Marsaglia 32-bit)",
        shortName: "Xorshift",
        category: "Bit-Manipulation",
        shortCategory: "Modern, fast",
        description:
          "Ultra-fast generator relying solely on XOR and bit-shift instructions without arithmetic multiplication.",
        flawOrCharacteristic:
          "Extremely fast execution; exhibits GF(2) linearity flaws detectable by binary matrix rank tests.",
        period: "2^32 - 1",
        range: "2^32 - 1"
      },
      ms: {
        name: "Middle-Square (von Neumann, 1949)",
        shortName: "Middle-Square",
        category: "Historical Educational",
        shortCategory: "Historic",
        description:
          "Historical middle-square method designed by John von Neumann for the ENIAC computer.",
        flawOrCharacteristic:
          "Quickly collapses into short repeating cycles or degenerates permanently into zeros (zero-loop trap).",
        period: "Variable (Short)",
        range: "variable"
      },
      bbs: {
        name: "Blum Blum Shub (BBS)",
        shortName: "Blum Blum Shub",
        category: "Cryptographic Foundations",
        shortCategory: "Cryptographic",
        description:
          "Quadratic residue generator X_(n+1) = X_n^2 mod M using verified 64-bit safe Blum primes (128-bit demonstration modulus).",
        flawOrCharacteristic:
          "Provably tied to integer factorization hardness; uses a 128-bit educational modulus for interactive speed (production requires >= 2048-bit keys).",
        period: "lambda(lambda(M))",
        range: "safe 128-bit M"
      }
    },

    duelTitle: "Duel Comparison: Benchmark 2 PRNGs",
    duelSubtitle:
      "Compare statistical qualities, visual noise uniformity, and 7-test pass rates in parallel on dedicated Web Workers.",
    duelSideA: "Side A",
    duelSideB: "Side B",
    duelSeedLabel: "Shared seed",
    duelSampleLabel: "Sample count",
    duelStartBtn: "Start Duel Comparison",
    duelRunningBtn: "Running workers...",
    duelTestsPassed: (p, t) => `${p}/${t} Tests Passed`,
    duelEntropyLabel: "Entropy:",

    aboutTitle: "About PRNG Toolkit",
    aboutDesc:
      "PRNG Toolkit is a high-performance scientific simulation and hypothesis testing suite built to evaluate pseudo-random sequence quality rigorously against core NIST SP 800-22 and classical statistical benchmarks.",
    aboutDevTitle: "Developer",
    aboutDevName: "Benny Pepper",
    aboutDevRole: "Software Engineer & Computational Explorer",
    aboutBio:
      "Engineered with a focus on mathematical precision, multithreaded Web Worker performance, and a sterile scientific instrument design without visual distractions.",
    aboutProfileLink: "GitHub Profile",
    aboutRepoLink: "GitHub Repository",
    aboutFeaturesTitle: "Core Capabilities",
    aboutFeaturesList: [
      "Multithreaded Web Worker engine handling up to 200k sample generations and parallel duels with zero UI lockup.",
      "7 algorithms: Mersenne Twister (verified against C++ std::mt19937), PCG32, LCG, RANDU, Xorshift32, Middle-Square, and Blum Blum Shub (64-bit safe Blum primes).",
      "7 statistical hypothesis tests: 4 NIST SP 800-22 bit tests (Monobit, Block Frequency, Runs, Cumulative Sums) and 3 classical tests (Chi-Square, Pearson Lag-1 Autocorrelation, 3-Digit Poker) plus Shannon Entropy.",
      "Dual visualizers: 2D noise bitmap (Grayscale & Binary) and 3D Three.js Marsaglia hyperplane lattice demonstrator.",
      "Parallel Web Worker duel mode and zero-dependency export to CSV, XLSX (OOXML), and JSON."
    ],
    footerCopyright: "PRNG Toolkit: The Science of Chaos (NIST SP 800-22 & Classical Audit Suite)",
    footerCreatedBy: "Created by",
    footerRepoLink: "GitHub Repository",
    footerTech: "Built with Next.js 16, React 19, TypeScript & Three.js"
  }
};
