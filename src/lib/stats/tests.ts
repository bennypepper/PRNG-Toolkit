export type TestMetricKind =
  | "monobit"
  | "blockFrequency"
  | "runs"
  | "runsPreconditionFailed"
  | "cusum"
  | "chisquare"
  | "autocorrelation"
  | "autocorrelationConstant"
  | "poker"
  | "insufficientBits"
  | "insufficientSamples";

export interface TestSummaryData {
  kind: TestMetricKind;
  pValue?: number;
  onesPct?: number;
  blockCount?: number;
  blockSize?: number;
  runsCount?: number;
  maxExcursion?: number;
  chiSquare?: number;
  criticalValue?: number;
  zScore?: number;
  minRequired?: number;
}

export interface HistogramChartData {
  labels: string[];
  observed: number[];
  expected: number[];
}

export interface ScatterChartData {
  points: { x: number; y: number }[];
}

export interface PokerChartData {
  observed: number[];
  expected: number[];
}

export type TestChartData = HistogramChartData | ScatterChartData | PokerChartData;

export interface TestResult {
  id: string;
  suite: "nist" | "classical";
  alpha: number;
  passed: boolean | "N/A";
  summaryData: TestSummaryData;
  details: Record<string, string | number>;
  decisionKey: string;
  chartType?: "histogram" | "scatter" | "poker-distribution";
  chartData?: TestChartData;
}

export interface StatisticalAuditSummary {
  sampleCount: number;
  modulus: number;
  effectiveBitsPerSample: number;
  totalTests: number;
  passedCount: number;
  failedCount: number;
  naCount: number;
  overallPassed: boolean;
  shannonEntropy: number;
  durationMs: number;
  tests: TestResult[];
}

/**
 * Standard Error Function Approximation (Abramowitz & Stegun 7.1.26, max error < 1.5e-7)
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
  const y =
    1.0 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
      t *
      Math.exp(-absX * absX);
  return sign * y;
}

export function erfc(x: number): number {
  if (x < 0) return 2 - erfc(-x);
  return Math.max(0, Math.min(2, 1 - erf(x)));
}

/**
 * Standard Normal CDF Phi(x)
 */
export function normalCdf(x: number): number {
  return 0.5 * (1 + erf(x / Math.SQRT2));
}

/**
 * Log-Gamma function (Lanczos approximation, 15-digit accuracy)
 */
function logGamma(z: number): number {
  const g = 7;
  const c = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7
  ];

  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const zm = z - 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) {
    x += c[i] / (zm + i);
  }
  const t = zm + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

/**
 * Upper Regularized Incomplete Gamma Function Q(a, x) = igamc(a, x)
 * Used by NIST SP 800-22 Block Frequency and Chi-Square P-values.
 */
export function igamc(a: number, x: number): number {
  if (x <= 0 || a <= 0) return 1;
  if (!Number.isFinite(x)) return 0;

  const eps = 1e-12;
  const maxIter = 500;
  const gln = logGamma(a);

  if (x < a + 1) {
    // Series expansion for lower regularized gamma P(a, x), then Q = 1 - P
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= maxIter; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * eps) break;
    }
    const lower = sum * Math.exp(-x + a * Math.log(x) - gln);
    return Math.max(0, Math.min(1, 1 - lower));
  }

  // Modified Lentz continued fraction for upper regularized gamma Q(a, x)
  const fpmin = 1e-300;
  let b = x + 1 - a;
  let c = 1 / fpmin;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= maxIter; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < fpmin) d = fpmin;
    c = b + an / c;
    if (Math.abs(c) < fpmin) c = fpmin;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < eps) break;
  }
  const upper = Math.exp(-x + a * Math.log(x) - gln) * h;
  return Math.max(0, Math.min(1, upper));
}

export function formatPValue(p: number): string {
  if (!Number.isFinite(p)) return "0.000000";
  return p >= 0.0001 ? p.toFixed(6) : p.toExponential(4);
}

function isPowerOfTwo(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  const b = BigInt(n);
  return (b & (b - 1n)) === 0n;
}

/**
 * Extract an unbiased flat bitstream (values 0 or 1) from samples without
 * allocating multi-megabyte strings or introducing zero-padded MSB bias.
 */
export function extractBitStream(
  rawNumbers: number[],
  normalizedNumbers: number[],
  modulus: number
): { bits: Uint8Array; bitsPerSample: number } {
  const n = rawNumbers.length;
  const isFloat = modulus === 1;
  const exactPow2 = !isFloat && isPowerOfTwo(modulus);

  const bitsPerSample = isFloat
    ? 32
    : exactPow2
    ? Math.min(32, Math.round(Math.log2(modulus)))
    : Math.max(1, Math.min(32, Math.floor(Math.log2(modulus))));

  const bits = new Uint8Array(n * bitsPerSample);
  const scale = Math.pow(2, bitsPerSample);
  const shiftHigh = exactPow2 ? Math.max(0, Math.round(Math.log2(modulus)) - bitsPerSample) : 0;
  const highDivisor = shiftHigh > 0 ? Math.pow(2, shiftHigh) : 1;

  let offset = 0;
  for (let i = 0; i < n; i++) {
    let word: number;
    if (exactPow2) {
      const clamped = Math.max(0, rawNumbers[i]);
      word = (shiftHigh > 0 ? Math.floor(clamped / highDivisor) : clamped) >>> 0;
    } else {
      const u = Math.max(0, Math.min(0.999999999999, normalizedNumbers[i]));
      word = Math.floor(u * scale) >>> 0;
    }
    for (let b = bitsPerSample - 1; b >= 0; b--) {
      bits[offset++] = (word >>> b) & 1;
    }
  }

  return { bits, bitsPerSample };
}

/**
 * 1. Frequency (Monobit) Test (NIST SP 800-22 Section 2.1, alpha = 0.01)
 */
export function frequencyMonobitTest(bits: Uint8Array): TestResult {
  const n = bits.length;
  if (n < 100) {
    return {
      id: "monobit",
      suite: "nist",
      alpha: 0.01,
      passed: "N/A",
      summaryData: { kind: "insufficientBits", minRequired: 100 },
      decisionKey: "naInsufficientBits",
      details: { minRequiredBits: 100, analyzedBits: n }
    };
  }

  let ones = 0;
  for (let i = 0; i < n; i++) {
    ones += bits[i];
  }
  const zeroes = n - ones;
  const proportionOnes = ones / n;
  const Sn = Math.abs(ones - zeroes);
  const sObs = Sn / Math.sqrt(n);
  const pValue = erfc(sObs / Math.SQRT2);
  const passed = pValue >= 0.01;

  return {
    id: "monobit",
    suite: "nist",
    alpha: 0.01,
    passed,
    summaryData: {
      kind: "monobit",
      pValue,
      onesPct: proportionOnes * 100
    },
    decisionKey: passed ? "monobitPass" : "monobitFail",
    details: {
      analyzedBits: n,
      observedOnes: `${ones.toLocaleString()} (${(proportionOnes * 100).toFixed(2)}%)`,
      observedZeroes: `${zeroes.toLocaleString()} (${((1 - proportionOnes) * 100).toFixed(2)}%)`,
      snStatistic: Sn,
      pValue: formatPValue(pValue)
    }
  };
}

/**
 * 2. Frequency Test within a Block (NIST SP 800-22 Section 2.2, alpha = 0.01)
 */
export function blockFrequencyTest(bits: Uint8Array, preferredBlockSize = 128): TestResult {
  const n = bits.length;
  if (n < 200) {
    return {
      id: "blockFrequency",
      suite: "nist",
      alpha: 0.01,
      passed: "N/A",
      summaryData: { kind: "insufficientBits", minRequired: 200 },
      decisionKey: "naInsufficientBits",
      details: { minRequiredBits: 200, analyzedBits: n }
    };
  }

  const blockSize = n >= preferredBlockSize * 10 ? preferredBlockSize : Math.max(20, Math.floor(n / 10));
  const blockCount = Math.floor(n / blockSize);

  let sumSq = 0;
  for (let b = 0; b < blockCount; b++) {
    let blockOnes = 0;
    const base = b * blockSize;
    for (let j = 0; j < blockSize; j++) {
      blockOnes += bits[base + j];
    }
    const diff = blockOnes / blockSize - 0.5;
    sumSq += diff * diff;
  }

  const chiSquare = 4 * blockSize * sumSq;
  const pValue = igamc(blockCount / 2, chiSquare / 2);
  const passed = pValue >= 0.01;

  return {
    id: "blockFrequency",
    suite: "nist",
    alpha: 0.01,
    passed,
    summaryData: {
      kind: "blockFrequency",
      pValue,
      blockCount,
      blockSize
    },
    decisionKey: passed ? "blockFrequencyPass" : "blockFrequencyFail",
    details: {
      blockSizeBits: blockSize,
      blockCount,
      chiSquareStat: chiSquare.toFixed(4),
      pValue: formatPValue(pValue)
    }
  };
}

/**
 * 3. Runs Test (NIST SP 800-22 Section 2.3, alpha = 0.01)
 */
export function runsTest(bits: Uint8Array): TestResult {
  const n = bits.length;
  if (n < 100) {
    return {
      id: "runs",
      suite: "nist",
      alpha: 0.01,
      passed: "N/A",
      summaryData: { kind: "insufficientBits", minRequired: 100 },
      decisionKey: "naInsufficientBits",
      details: { minRequiredBits: 100, analyzedBits: n }
    };
  }

  let ones = 0;
  for (let i = 0; i < n; i++) {
    ones += bits[i];
  }
  const pi = ones / n;
  const tau = 2 / Math.sqrt(n);

  if (Math.abs(pi - 0.5) >= tau) {
    return {
      id: "runs",
      suite: "nist",
      alpha: 0.01,
      passed: false,
      summaryData: { kind: "runsPreconditionFailed" },
      decisionKey: "runsPreconditionFail",
      details: {
        proportionDeviation: Math.abs(pi - 0.5).toFixed(4),
        maxPreconditionBound: tau.toFixed(4),
        pValue: "0.000000"
      }
    };
  }

  let Vn = 1;
  for (let i = 0; i < n - 1; i++) {
    if (bits[i] !== bits[i + 1]) Vn++;
  }

  const expectedRuns = 2 * n * pi * (1 - pi);
  const numerator = Math.abs(Vn - expectedRuns);
  const denominator = 2 * Math.sqrt(2 * n) * pi * (1 - pi);
  const pValue = erfc(numerator / denominator);
  const passed = pValue >= 0.01;

  return {
    id: "runs",
    suite: "nist",
    alpha: 0.01,
    passed,
    summaryData: {
      kind: "runs",
      pValue,
      runsCount: Vn
    },
    decisionKey: passed ? "runsPass" : "runsFail",
    details: {
      detectedRuns: Vn,
      expectedRuns: expectedRuns.toFixed(1),
      pValue: formatPValue(pValue)
    }
  };
}

/**
 * 4. Cumulative Sums (Forward) Test (NIST SP 800-22 Section 2.13, alpha = 0.01)
 */
export function cumulativeSumsTest(bits: Uint8Array): TestResult {
  const n = bits.length;
  if (n < 100) {
    return {
      id: "cusum",
      suite: "nist",
      alpha: 0.01,
      passed: "N/A",
      summaryData: { kind: "insufficientBits", minRequired: 100 },
      decisionKey: "naInsufficientBits",
      details: { minRequiredBits: 100, analyzedBits: n }
    };
  }

  let sum = 0;
  let maxExcursion = 0;
  for (let i = 0; i < n; i++) {
    sum += bits[i] === 1 ? 1 : -1;
    const absSum = Math.abs(sum);
    if (absSum > maxExcursion) maxExcursion = absSum;
  }

  let pValue = 0;
  if (maxExcursion > 0) {
    const sqrtN = Math.sqrt(n);
    const z = maxExcursion;

    let sumA = 0;
    const kStartA = Math.floor((-n / z + 1) / 4);
    const kEndA = Math.floor((n / z - 1) / 4);
    for (let k = kStartA; k <= kEndA; k++) {
      sumA +=
        normalCdf(((4 * k + 1) * z) / sqrtN) -
        normalCdf(((4 * k - 1) * z) / sqrtN);
    }

    let sumB = 0;
    const kStartB = Math.floor((-n / z - 3) / 4);
    const kEndB = Math.floor((n / z - 1) / 4);
    for (let k = kStartB; k <= kEndB; k++) {
      sumB +=
        normalCdf(((4 * k + 3) * z) / sqrtN) -
        normalCdf(((4 * k + 1) * z) / sqrtN);
    }

    pValue = Math.max(0, Math.min(1, 1 - sumA + sumB));
  }

  const passed = pValue >= 0.01;

  return {
    id: "cusum",
    suite: "nist",
    alpha: 0.01,
    passed,
    summaryData: {
      kind: "cusum",
      pValue,
      maxExcursion
    },
    decisionKey: passed ? "cusumPass" : "cusumFail",
    details: {
      analyzedBits: n,
      maxExcursion,
      finalDrift: sum,
      pValue: formatPValue(pValue)
    }
  };
}

/**
 * 5. Chi-Square Uniformity Test (Classical 10-bin Goodness-of-Fit, df = 9, alpha = 0.05)
 */
export function chiSquareTest(normalizedNumbers: number[]): TestResult {
  const n = normalizedNumbers.length;
  const k = 10;
  const criticalValue = 16.919;

  if (n < 100) {
    return {
      id: "chisquare",
      suite: "classical",
      alpha: 0.05,
      passed: "N/A",
      summaryData: { kind: "insufficientSamples", minRequired: 100 },
      decisionKey: "naInsufficientSamples",
      details: { minRequiredSamples: 100, sampleCount: n }
    };
  }

  const observed = new Array<number>(k).fill(0);
  for (let i = 0; i < n; i++) {
    const u = normalizedNumbers[i];
    const clamped = Number.isFinite(u) ? Math.max(0, Math.min(0.999999999999, u)) : 0;
    const bin = Math.min(k - 1, Math.floor(clamped * k));
    observed[bin]++;
  }

  const expected = n / k;
  let chiSquare = 0;
  for (let i = 0; i < k; i++) {
    const diff = observed[i] - expected;
    chiSquare += (diff * diff) / expected;
  }

  const pValue = igamc((k - 1) / 2, chiSquare / 2);
  const passed = chiSquare <= criticalValue;

  return {
    id: "chisquare",
    suite: "classical",
    alpha: 0.05,
    passed,
    summaryData: {
      kind: "chisquare",
      chiSquare,
      criticalValue,
      pValue
    },
    decisionKey: passed ? "chiSquarePass" : "chiSquareFail",
    details: {
      chiSquareStat: chiSquare.toFixed(4),
      criticalThreshold: criticalValue,
      pValue: formatPValue(pValue),
      perBinExpectation: expected.toFixed(1)
    },
    chartType: "histogram",
    chartData: {
      labels: Array.from(
        { length: k },
        (_, i) => `${(i * 0.1).toFixed(1)}-${((i + 1) * 0.1).toFixed(1)}`
      ),
      observed,
      expected: Array(k).fill(expected)
    }
  };
}

/**
 * 6. Serial Autocorrelation Test (Lag-1 Pearson r_1, alpha = 0.05, |Z| <= 1.96)
 */
export function autocorrelationTest(normalizedNumbers: number[]): TestResult {
  const n = normalizedNumbers.length;
  if (n < 100) {
    return {
      id: "autocorrelation",
      suite: "classical",
      alpha: 0.05,
      passed: "N/A",
      summaryData: { kind: "insufficientSamples", minRequired: 100 },
      decisionKey: "naInsufficientSamples",
      details: { minRequiredSamples: 100, sampleCount: n }
    };
  }

  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += normalizedNumbers[i];
  }
  const mean = sum / n;

  let covSum = 0;
  let varSum = 0;
  for (let i = 0; i < n; i++) {
    const dx = normalizedNumbers[i] - mean;
    varSum += dx * dx;
    if (i < n - 1) {
      covSum += dx * (normalizedNumbers[i + 1] - mean);
    }
  }

  const maxPlot = Math.min(n - 1, 800);
  const scatterPoints = new Array<{ x: number; y: number }>(maxPlot);
  for (let i = 0; i < maxPlot; i++) {
    scatterPoints[i] = {
      x: Number(normalizedNumbers[i].toFixed(4)),
      y: Number(normalizedNumbers[i + 1].toFixed(4))
    };
  }

  if (varSum <= 1e-18) {
    return {
      id: "autocorrelation",
      suite: "classical",
      alpha: 0.05,
      passed: false,
      summaryData: { kind: "autocorrelationConstant" },
      decisionKey: "autocorrConstantFail",
      details: {
        zScoreStat: "Infinity",
        pearsonR1: "1.000000",
        criticalBound: "[-1.96, +1.96]",
        pValue: "0.000000"
      },
      chartType: "scatter",
      chartData: { points: scatterPoints }
    };
  }

  const r1 = covSum / varSum;
  const Z = r1 * Math.sqrt(n);
  const pValue = erfc(Math.abs(Z) / Math.SQRT2);
  const passed = Math.abs(Z) <= 1.96;

  return {
    id: "autocorrelation",
    suite: "classical",
    alpha: 0.05,
    passed,
    summaryData: {
      kind: "autocorrelation",
      zScore: Z,
      pValue
    },
    decisionKey: passed ? "autocorrPass" : "autocorrFail",
    details: {
      zScoreStat: Z.toFixed(4),
      pearsonR1: r1.toFixed(6),
      criticalBound: "[-1.96, +1.96]",
      pValue: formatPValue(pValue)
    },
    chartType: "scatter",
    chartData: { points: scatterPoints }
  };
}

/**
 * 7. Poker Test (3-Digit Hand Combinations on Normalized [0, 1) Values, df = 2, alpha = 0.05)
 */
export function pokerTest(normalizedNumbers: number[]): TestResult {
  const n = normalizedNumbers.length;
  const criticalValue = 5.9915;

  if (n < 50) {
    return {
      id: "poker",
      suite: "classical",
      alpha: 0.05,
      passed: "N/A",
      summaryData: { kind: "insufficientSamples", minRequired: 50 },
      decisionKey: "naInsufficientSamples",
      details: { minRequiredSamples: 50, sampleCount: n }
    };
  }

  const observed = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const rawU = normalizedNumbers[i];
    const u = Number.isFinite(rawU) ? Math.max(0, Math.min(0.999999999999, rawU)) : 0;
    const hand = Math.floor(u * 1000);
    const d0 = Math.floor(hand / 100);
    const d1 = Math.floor((hand % 100) / 10);
    const d2 = hand % 10;

    if (d0 === d1 && d1 === d2) {
      observed[2]++; // Three of a kind (aaa)
    } else if (d0 === d1 || d1 === d2 || d0 === d2) {
      observed[1]++; // Exactly one pair (aab)
    } else {
      observed[0]++; // All three distinct (abc)
    }
  }

  const expected = [n * 0.72, n * 0.27, n * 0.01];
  let chiSquare = 0;
  for (let i = 0; i < 3; i++) {
    const diff = observed[i] - expected[i];
    chiSquare += (diff * diff) / expected[i];
  }

  const pValue = Math.exp(-chiSquare / 2); // Exact igamc(1, chiSquare / 2) for df = 2
  const passed = chiSquare <= criticalValue;

  return {
    id: "poker",
    suite: "classical",
    alpha: 0.05,
    passed,
    summaryData: {
      kind: "poker",
      chiSquare,
      criticalValue,
      pValue
    },
    decisionKey: passed ? "pokerPass" : "pokerFail",
    details: {
      pokerAllDistinct: `${observed[0].toLocaleString()} / ${expected[0].toFixed(1)}`,
      pokerOnePair: `${observed[1].toLocaleString()} / ${expected[1].toFixed(1)}`,
      pokerThreeKind: `${observed[2].toLocaleString()} / ${expected[2].toFixed(1)}`,
      chiSquareStat: chiSquare.toFixed(4),
      pValue: formatPValue(pValue)
    },
    chartType: "poker-distribution",
    chartData: {
      observed,
      expected
    }
  };
}

/**
 * 8. Shannon Information Entropy (Bits per Byte, Range 0.0000 - 8.0000)
 * Packs consecutive 8-bit symbols from the extracted bitstream so float datasets,
 * 31-bit generators, and arbitrary-modulus generators are measured without zero-padding bias.
 */
export function calculateShannonEntropyFromBits(bits: Uint8Array): number {
  const totalBytes = Math.floor(bits.length / 8);
  if (totalBytes === 0) return 0;

  const byteCounts = new Uint32Array(256);
  for (let i = 0; i < totalBytes; i++) {
    const base = i * 8;
    const byteVal =
      (bits[base] << 7) |
      (bits[base + 1] << 6) |
      (bits[base + 2] << 5) |
      (bits[base + 3] << 4) |
      (bits[base + 4] << 3) |
      (bits[base + 5] << 2) |
      (bits[base + 6] << 1) |
      bits[base + 7];
    byteCounts[byteVal]++;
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
 * Convenience wrapper calculating Shannon entropy directly from raw numbers and modulus.
 */
export function calculateShannonEntropy(rawNumbers: number[], modulus = 4294967296): number {
  if (!rawNumbers.length) return 0;
  const isFloat = modulus === 1;
  const normalized = new Array<number>(rawNumbers.length);
  for (let i = 0; i < rawNumbers.length; i++) {
    normalized[i] = isFloat ? rawNumbers[i] : rawNumbers[i] / modulus;
  }
  const { bits } = extractBitStream(rawNumbers, normalized, modulus);
  return calculateShannonEntropyFromBits(bits);
}

/**
 * Master Statistical Suite Executor
 */
export function runCompleteStatisticalAudit(
  rawNumbers: number[],
  modulus: number,
  durationMs = 0
): StatisticalAuditSummary {
  const safeModulus = Number.isFinite(modulus) && modulus > 0 ? modulus : 4294967296;
  const isFloat = safeModulus === 1;

  const normalizedNumbers = new Array<number>(rawNumbers.length);
  for (let i = 0; i < rawNumbers.length; i++) {
    const val = rawNumbers[i];
    const norm = isFloat ? val : val / safeModulus;
    normalizedNumbers[i] = Number.isFinite(norm) ? Math.max(0, Math.min(0.999999999999, norm)) : 0;
  }

  const { bits, bitsPerSample } = extractBitStream(rawNumbers, normalizedNumbers, safeModulus);

  const tests: TestResult[] = [
    frequencyMonobitTest(bits),
    blockFrequencyTest(bits),
    runsTest(bits),
    cumulativeSumsTest(bits),
    chiSquareTest(normalizedNumbers),
    autocorrelationTest(normalizedNumbers),
    pokerTest(normalizedNumbers)
  ];

  let passedCount = 0;
  let failedCount = 0;
  let naCount = 0;
  for (const t of tests) {
    if (t.passed === true) passedCount++;
    else if (t.passed === false) failedCount++;
    else naCount++;
  }

  const shannonEntropy = calculateShannonEntropyFromBits(bits);

  return {
    sampleCount: rawNumbers.length,
    modulus: safeModulus,
    effectiveBitsPerSample: bitsPerSample,
    totalTests: tests.length,
    passedCount,
    failedCount,
    naCount,
    overallPassed: failedCount === 0 && passedCount > 0,
    shannonEntropy,
    durationMs,
    tests
  };
}
