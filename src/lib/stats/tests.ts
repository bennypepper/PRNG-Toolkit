export interface TestResult {
  id: string;
  name: string;
  passed: boolean | "N/A";
  summaryMetric: string;
  description: string;
  nullHypothesis: string;
  thresholdCriteria: string;
  methodology: string;
  details: Record<string, string | number>;
  chartType?: "histogram" | "scatter" | "poker-distribution";
  chartData?: any;
}

export interface StatisticalAuditSummary {
  sampleCount: number;
  modulus: number;
  totalTests: number;
  passedCount: number;
  failedCount: number;
  overallPassed: boolean;
  shannonEntropy: number;
  durationMs: number;
  tests: TestResult[];
}

/**
 * Standard Error Function Approximation (Abramowitz and Stegun)
 */
export function erf(x: number): number {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x);
  const t = 1.0 / (1.0 + p * absX);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-absX * absX);
  return sign * y;
}

export function erfc(x: number): number {
  return 1 - erf(x);
}

/**
 * 1. Frequency (Monobit) Test (NIST SP 800-22 Section 2.1)
 */
export function frequencyMonobitTest(binaryString: string): TestResult {
  const n = binaryString.length;
  if (n < 100) {
    return {
      id: "monobit",
      name: "Frequency (Monobit) Test",
      passed: "N/A",
      summaryMetric: "N/A (<100 bit)",
      description: "Menguji keseimbangan proporsi bit 0 dan bit 1 dalam representasi biner deret bilangan.",
      nullHypothesis: "Deret biner bersifat acak sempurna dengan proporsi bit 0 dan bit 1 masing-masing bernilai 50% (seperti lemparan koin adil).",
      thresholdCriteria: "P-Value >= 0.01 (Tingkat Signifikansi α = 1%)",
      methodology: "Menghitung selisih bit 1 dan bit 0 (Sn), kemudian menghitung statistik s_obs = |Sn| / sqrt(n) dan P-value = erfc(s_obs / sqrt(2)).",
      details: { "Alasan": "Jumlah bit minimal yang dibutuhkan adalah 100 bit." }
    };
  }

  let ones = 0;
  for (let i = 0; i < n; i++) {
    if (binaryString[i] === "1") ones++;
  }
  const zeroes = n - ones;
  const proportionOnes = ones / n;
  const Sn = Math.abs(ones - zeroes);
  const sObs = Sn / Math.sqrt(n);
  const pValue = erfc(sObs / Math.SQRT2);
  const passed = pValue >= 0.01;

  return {
    id: "monobit",
    name: "Frequency (Monobit) Test",
    passed,
    summaryMetric: `P-Val: ${pValue >= 0.0001 ? pValue.toFixed(4) : pValue.toExponential(3)} (${(proportionOnes * 100).toFixed(1)}% bit 1)`,
    description: "Uji keacakan paling fundamental. Menilai apakah perbandingan angka 0 dan 1 terdistribusi secara seimbang tanpa kecenderungan bias kutub.",
    nullHypothesis: "Deret biner acak seragam: Probabilitas munculnya bit 1 sama dengan probabilitas bit 0 (P = 0.5).",
    thresholdCriteria: "P-Value >= 0.01 (Ambang toleransi tingkat signifikansi 1%)",
    methodology: "Mengonversi seluruh bilangan ke dalam untaian biner, mengkalkulasi selisih Sn, dan menghitung p-value menggunakan fungsi galat komplementer (erfc).",
    details: {
      "Total Bit Dianalisis": n,
      "Bit 1 Terobservasi": `${ones} (${(proportionOnes * 100).toFixed(2)}%)`,
      "Bit 0 Terobservasi": `${zeroes} (${((1 - proportionOnes) * 100).toFixed(2)}%)`,
      "Statistik Sn": Sn,
      "P-Value": pValue >= 0.0001 ? pValue.toFixed(6) : pValue.toExponential(4),
      "Keputusan Uji": passed ? "Gagal Menolak H0 (Lulus - Proporsi Normal)" : "Tolak H0 (Gagal - Proporsi Timpang)"
    }
  };
}

/**
 * 2. Runs Test (NIST SP 800-22 Section 2.3)
 */
export function runsTest(binaryString: string): TestResult {
  const n = binaryString.length;
  if (n < 100) {
    return {
      id: "runs",
      name: "Runs Test (Osilasi Bit)",
      passed: "N/A",
      summaryMetric: "N/A (<100 bit)",
      description: "Menganalisis frekuensi osilasi dan pergantian antara rangkaian bit identik berturut-turut.",
      nullHypothesis: "Rangkaian bit identik muncul secara alami tanpa pola repetitif atau kekakuan pergantian.",
      thresholdCriteria: "P-Value >= 0.01",
      methodology: "Menghitung jumlah total 'runs' Vn dan membandingkannya dengan nilai ekspektasi varians biner.",
      details: { "Alasan": "Jumlah bit minimal yang dibutuhkan adalah 100 bit." }
    };
  }

  let ones = 0;
  for (let i = 0; i < n; i++) {
    if (binaryString[i] === "1") ones++;
  }
  const pi = ones / n;

  // Prasyarat uji frekuensi NIST
  if (Math.abs(pi - 0.5) >= 2 / Math.sqrt(n)) {
    return {
      id: "runs",
      name: "Runs Test (Osilasi Bit)",
      passed: false,
      summaryMetric: "Gagal (Prasyarat Proporsi Gagal)",
      description: "Mendeteksi apakah perpindahan nilai 0 ke 1 terjadi terlalu lambat (bergerombol) atau terlalu cepat (berosilasi kaku).",
      nullHypothesis: "Pergantian deretan bit identik berdistribusi acak sesuai teori probabilitas Bernoulli.",
      thresholdCriteria: "P-Value >= 0.01 (serta lulus prasyarat |π - 0.5| < 2/√n)",
      methodology: "Prasyarat Monobit gagal karena proporsi bit terlalu ekstrem, sehingga Runs Test otomatis gugur.",
      details: {
        "Penyebab Kegagalan": "Proporsi bit terlalu tidak seimbang untuk menguji osilasi runs.",
        "Deviasi Proporsi": Math.abs(pi - 0.5).toFixed(4),
        "Batas Maksimum": (2 / Math.sqrt(n)).toFixed(4),
        "Keputusan Uji": "Tolak H0 (Gagal Prasyarat Distribusi)"
      }
    };
  }

  let Vn = 1;
  for (let i = 0; i < n - 1; i++) {
    if (binaryString[i] !== binaryString[i + 1]) Vn++;
  }

  const numerator = Math.abs(Vn - 2 * n * pi * (1 - pi));
  const denominator = 2 * Math.sqrt(2 * n) * pi * (1 - pi);
  const pValue = erfc(numerator / denominator);
  const passed = pValue >= 0.01;

  return {
    id: "runs",
    name: "Runs Test (Osilasi Bit)",
    passed,
    summaryMetric: `P-Val: ${pValue >= 0.0001 ? pValue.toFixed(4) : pValue.toExponential(3)} (${Vn} runs)`,
    description: "Menganalisis panjang dan jumlah untaian bit sejenis tanpa putus (contoh: 11111 atau 0000). Jika bit terlalu sering berganti (101010) atau terlalu jarang (111111), deret tidak acak.",
    nullHypothesis: "Pergantian antara rangkaian bit 0 dan 1 berlangsung secara alamiah tanpa pengelompokan yang kaku.",
    thresholdCriteria: "P-Value >= 0.01 (Tingkat Signifikansi α = 1%)",
    methodology: "Menghitung total pergantian keadaan Vn, menghitung nilai Z relatif terhadap variansi, dan mengekstrak p-value melalui fungsi erfc.",
    details: {
      "Jumlah Runs Terdeteksi (Vn)": Vn,
      "Ekspektasi Teoretis Runs": (2 * n * pi * (1 - pi)).toFixed(1),
      "P-Value": pValue >= 0.0001 ? pValue.toFixed(6) : pValue.toExponential(4),
      "Keputusan Uji": passed ? "Gagal Menolak H0 (Lulus - Pola Osilasi Wajar)" : "Tolak H0 (Gagal - Pola Pergantian Terlalu Kaku/Bergerombol)"
    }
  };
}

/**
 * 3. Chi-Square Uniformity Test
 */
export function chiSquareTest(normalizedNumbers: number[]): TestResult {
  const n = normalizedNumbers.length;
  const k = 10; // 10 bins [0.0-0.1, 0.1-0.2, ... 0.9-1.0]

  if (n < 100) {
    return {
      id: "chisquare",
      name: "Chi-Square Uniformity Test",
      passed: "N/A",
      summaryMetric: "N/A (<100 sampel)",
      description: "Memeriksa keseragaman persebaran angka acak di seluruh rentang interval nilai.",
      nullHypothesis: "Angka terdistribusi secara seragam di 10 partisi interval.",
      thresholdCriteria: "Chi-Square <= 16.919 (df = 9, α = 0.05)",
      methodology: "Membagi domain ke dalam 10 kotak dan menghitung deviasi terkuadrat.",
      details: { "Alasan": "Jumlah sampel minimal adalah 100 angka." }
    };
  }

  const observed = new Array(k).fill(0);
  for (const num of normalizedNumbers) {
    const bin = Math.min(Math.floor(num * k), k - 1);
    observed[bin]++;
  }

  const expected = n / k;
  let chiSquare = 0;
  for (let i = 0; i < k; i++) {
    chiSquare += Math.pow(observed[i] - expected, 2) / expected;
  }

  // df = 9, alpha = 0.05, critical value = 16.919
  const criticalValue = 16.919;
  const passed = chiSquare <= criticalValue;

  return {
    id: "chisquare",
    name: "Chi-Square Uniformity Test",
    passed,
    summaryMetric: `χ² = ${chiSquare.toFixed(2)} (Kritis: ${criticalValue})`,
    description: "Memastikan seluruh bilangan terdistribusi secara rata pada seluruh rentang nilai tanpa menumpuk di area tertentu.",
    nullHypothesis: "Angka-angka terdistribusi seragam secara merata di 10 subdivisi interval (masing-masing menampung 10% data).",
    thresholdCriteria: `Statistik Chi² <= ${criticalValue} (Derajat kebebasan = 9, α = 0.05)`,
    methodology: "Membagi rentang [0, 1] menjadi 10 partisi, menghitung selisih kuadrat antara jumlah observasi dan nilai ekspektasi teoritis (N/10).",
    details: {
      "Statistik Chi-Square (χ²)": chiSquare.toFixed(4),
      "Nilai Kritis Ambang Batas": criticalValue,
      "Ekspektasi Tiap Partisi": expected.toFixed(1),
      "Keputusan Uji": passed ? "Gagal Menolak H0 (Lulus - Distribusi Seragam Rata)" : "Tolak H0 (Gagal - Terjadi Penumpukan Nilai Tidak Wajar)"
    },
    chartType: "histogram",
    chartData: {
      labels: Array.from({ length: 10 }, (_, i) => `${(i * 0.1).toFixed(1)}-${((i + 1) * 0.1).toFixed(1)}`),
      observed,
      expected: Array(k).fill(expected)
    }
  };
}

/**
 * 4. Autocorrelation Test (Lag-1 Independence)
 */
export function autocorrelationTest(normalizedNumbers: number[]): TestResult {
  const n = normalizedNumbers.length;
  if (n < 100) {
    return {
      id: "autocorrelation",
      name: "Autocorrelation Test (Lag-1)",
      passed: "N/A",
      summaryMetric: "N/A (<100 sampel)",
      description: "Memeriksa independensi statistika antara bilangan saat ini dengan bilangan berikutnya.",
      nullHypothesis: "Tidak terdapat ketergantungan atau korelasi serial antar bilangan berturutan.",
      thresholdCriteria: "|Z| <= 1.96 (Tingkat kepercayaan 95%)",
      methodology: "Menghitung kovariansi lag-1 dan skor Z Pearson.",
      details: { "Alasan": "Jumlah sampel minimal adalah 100 angka." }
    };
  }

  const M = n - 1;
  let crossSum = 0;
  for (let i = 0; i < M; i++) {
    crossSum += normalizedNumbers[i] * normalizedNumbers[i + 1];
  }

  const rho = (12 / M) * crossSum - 3;
  const variance = (13 * M + 7) / (12 * (M + 1));
  const Z = rho / Math.sqrt(variance);
  const passed = Math.abs(Z) <= 1.96;

  // Siapkan subset sampel hingga 800 titik untuk visualisasi scatter plot
  const scatterPoints = [];
  const maxPlot = Math.min(M, 800);
  for (let i = 0; i < maxPlot; i++) {
    scatterPoints.push({ x: Number(normalizedNumbers[i].toFixed(4)), y: Number(normalizedNumbers[i + 1].toFixed(4)) });
  }

  return {
    id: "autocorrelation",
    name: "Autocorrelation Test (Lag-1)",
    passed,
    summaryMetric: `Z-Score = ${Z.toFixed(3)} (|Z| <= 1.96)`,
    description: "Menguji independensi statistik apakah nilai yang baru saja keluar mempengaruhi nilai berikutnya (contoh: angka tinggi selalu diikuti angka rendah).",
    nullHypothesis: "Setiap bilangan muncul secara independen tanpa keterikatan terhadap bilangan sebelumnya (korelasi lag-1 = 0).",
    thresholdCriteria: "|Z| <= 1.96 (Tingkat Kepercayaan 95%, α = 0.05)",
    methodology: "Menghitung pengali kovariansi lag-1 (rho) yang mengaitkan relasi X_i dengan X_(i+1), kemudian distandarkan menjadi Z-score.",
    details: {
      "Statistik Z-Score": Z.toFixed(4),
      "Koefisien Estimasi Rho": rho.toFixed(6),
      "Ambang Batas Kritis": "[-1.96, +1.96]",
      "Keputusan Uji": passed ? "Gagal Menolak H0 (Lulus - Independensi Terjamin)" : "Tolak H0 (Gagal - Terdeteksi Korelasi Serial Signifikan)"
    },
    chartType: "scatter",
    chartData: {
      points: scatterPoints
    }
  };
}

/**
 * 5. Poker Test (Hand of Three Digits)
 */
export function pokerTest(rawNumbers: number[], isFloat = false): TestResult {
  const n = rawNumbers.length;
  if (n < 50) {
    return {
      id: "poker",
      name: "Poker Test (Kombinasi Digit)",
      passed: "N/A",
      summaryMetric: "N/A (<50 sampel)",
      description: "Memperlakukan 3 digit desimal seperti kartu poker untuk menguji kombinasi probabilitas kemunculan.",
      nullHypothesis: "Kombinasi digit mematuhi distribusi probabilitas multinomial teoretis.",
      thresholdCriteria: "Chi² <= 5.991 (df = 2, α = 0.05)",
      methodology: "Mengelompokkan 3 digit terakhir ke dalam 3 kelas kombinasi dan menghitung Chi².",
      details: { "Alasan": "Jumlah sampel minimal adalah 50 angka." }
    };
  }

  // 3 Kategori: [Semua Beda (72%), Tepat 1 Pasang (27%), Tiga Sejenis (1%)]
  const observed = [0, 0, 0];
  for (const num of rawNumbers) {
    const u = isFloat
      ? Math.max(0, Math.min(0.99999999, num))
      : ((num >>> 0) / 4294967296);
    const last3 = Math.floor(u * 1000);
    const str = last3.toString().padStart(3, "0");

    const counts: Record<string, number> = {};
    for (const ch of str) {
      counts[ch] = (counts[ch] || 0) + 1;
    }
    const freq = Object.values(counts);

    if (freq.length === 3) {
      observed[0]++; // Tiga digit berbeda (abc)
    } else if (freq.includes(2)) {
      observed[1]++; // Satu pasang (aab)
    } else {
      observed[2]++; // Tiga sejenis (aaa)
    }
  }

  const expected = [n * 0.72, n * 0.27, n * 0.01];
  let chiSquare = 0;
  for (let i = 0; i < 3; i++) {
    chiSquare += Math.pow(observed[i] - expected[i], 2) / expected[i];
  }

  const criticalValue = 5.991; // df = 2, alpha = 0.05
  const passed = chiSquare <= criticalValue;

  return {
    id: "poker",
    name: "Poker Test (Kombinasi Digit)",
    passed,
    summaryMetric: `χ² = ${chiSquare.toFixed(2)} (Kritis: ${criticalValue})`,
    description: "Memperlakukan tiga digit terakhir setiap angka seperti kartu poker. Menilai apakah frekuensi pasangan digit mematuhi teori peluang murni.",
    nullHypothesis: "Frekuensi kombinasi tiga digit mematuhi peluang teoritis: ~72% berbeda semua, ~27% satu pasang, ~1% tiga angka kembar.",
    thresholdCriteria: `Statistik Chi² <= ${criticalValue} (Derajat kebebasan = 2, α = 0.05)`,
    methodology: "Mengelompokkan karakter digit ke dalam kelas multinomial dan menguji deviasi terhadap peluang baku menggunakan Chi-Square.",
    details: {
      "Tiga Digit Beda (Semua Beda)": `${observed[0]} (Teori: ${expected[0].toFixed(1)})`,
      "Satu Pasang (Pair)": `${observed[1]} (Teori: ${expected[1].toFixed(1)})`,
      "Tiga Sejenis (Kembar 3)": `${observed[2]} (Teori: ${expected[2].toFixed(1)})`,
      "Statistik Chi-Square": chiSquare.toFixed(4),
      "Keputusan Uji": passed ? "Gagal Menolak H0 (Lulus - Distribusi Peluang Akurat)" : "Tolak H0 (Gagal - Pola Digit Menyimpang dari Teori)"
    },
    chartType: "poker-distribution",
    chartData: {
      categories: ["Semua Beda (~72%)", "Satu Pasang (~27%)", "Tiga Sejenis (~1%)"],
      observed,
      expected
    }
  };
}

/**
 * 6. Shannon Entropy Calculator (Bits per Byte, Range: 0.0 - 8.0)
 */
export function calculateShannonEntropy(rawNumbers: number[]): number {
  if (!rawNumbers.length) return 0;
  const byteCounts = new Uint32Array(256);
  let totalBytes = 0;

  for (let i = 0; i < rawNumbers.length; i++) {
    const val = rawNumbers[i] >>> 0;
    byteCounts[val & 0xff]++;
    byteCounts[(val >>> 8) & 0xff]++;
    byteCounts[(val >>> 16) & 0xff]++;
    byteCounts[(val >>> 24) & 0xff]++;
    totalBytes += 4;
  }

  let entropy = 0;
  for (let i = 0; i < 256; i++) {
    if (byteCounts[i] > 0) {
      const p = byteCounts[i] / totalBytes;
      entropy -= p * Math.log2(p);
    }
  }
  return Number(entropy.toFixed(4));
}

/**
 * Master Statistical Suite Executor
 */
export function runCompleteStatisticalAudit(
  rawNumbers: number[],
  modulus: number,
  durationMs = 0
): StatisticalAuditSummary {
  const isFloat = modulus === 1;
  const bitLength = isFloat ? 32 : Math.max(1, Math.ceil(Math.log2(modulus)));

  // Bentuk representasi biner untuk Monobit & Runs
  const binaryChunks: string[] = [];
  for (let i = 0; i < rawNumbers.length; i++) {
    let iv = rawNumbers[i];
    if (isFloat) iv = Math.floor(iv * Math.pow(2, 32));
    if (iv < 0) iv = 0;
    binaryChunks.push(Math.floor(iv).toString(2).padStart(bitLength, "0"));
  }
  const binaryString = binaryChunks.join("");

  // Normalisasi angka ke rentang [0, 1)
  const normalizedNumbers = new Array<number>(rawNumbers.length);
  for (let i = 0; i < rawNumbers.length; i++) {
    normalizedNumbers[i] = isFloat ? rawNumbers[i] : rawNumbers[i] / modulus;
  }

  const tests: TestResult[] = [
    frequencyMonobitTest(binaryString),
    runsTest(binaryString),
    chiSquareTest(normalizedNumbers),
    autocorrelationTest(normalizedNumbers),
    pokerTest(rawNumbers, isFloat)
  ];

  let passedCount = 0;
  let failedCount = 0;
  for (const t of tests) {
    if (t.passed === true) passedCount++;
    else if (t.passed === false) failedCount++;
  }

  const shannonEntropy = calculateShannonEntropy(rawNumbers);

  return {
    sampleCount: rawNumbers.length,
    modulus,
    totalTests: tests.length,
    passedCount,
    failedCount,
    overallPassed: failedCount === 0 && passedCount > 0,
    shannonEntropy,
    durationMs,
    tests
  };
}
