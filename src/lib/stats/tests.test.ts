import { describe, expect, it } from "vitest";
import { createGenerator, getOperatingModulus } from "../prng/algorithms";
import {
  autocorrelationTest,
  blockFrequencyTest,
  calculateShannonEntropy,
  chiSquareTest,
  cumulativeSumsTest,
  igamc,
  pokerTest,
  runCompleteStatisticalAudit
} from "./tests";

describe("Statistical Hypothesis Suite (NIST SP 800-22 & Classical)", () => {
  it("computes accurate upper regularized incomplete gamma Q(a, x)", () => {
    // Q(1, x) = exp(-x)
    expect(igamc(1, 2)).toBeCloseTo(Math.exp(-2), 8);
    expect(igamc(1, 5.9915 / 2)).toBeCloseTo(0.05, 3);
    // Chi-square critical value: df=9 -> a=4.5, chi2=16.919 -> P ≈ 0.05
    expect(igamc(4.5, 16.919 / 2)).toBeCloseTo(0.05, 3);
  });

  it("decisively rejects a sorted ascending sequence in Autocorrelation Test (regression for P0-2)", () => {
    const sorted = Array.from({ length: 10000 }, (_, i) => i / 10000);
    const res = autocorrelationTest(sorted);
    expect(res.passed).toBe(false);
    expect(res.summaryData.zScore).toBeGreaterThan(90);
  });

  it("decisively rejects an alternating [0.01, 0.99] sequence and constant sequence in Autocorrelation Test", () => {
    const alternating = Array.from({ length: 2000 }, (_, i) => (i % 2 === 0 ? 0.01 : 0.99));
    const altRes = autocorrelationTest(alternating);
    expect(altRes.passed).toBe(false);
    expect(altRes.summaryData.zScore).toBeLessThan(-40);

    const constant = new Array<number>(500).fill(0.5);
    const constRes = autocorrelationTest(constant);
    expect(constRes.passed).toBe(false);
    expect(constRes.summaryData.kind).toBe("autocorrelationConstant");
  });

  it("passes all 7 statistical tests for MT19937, PCG32, and upgraded safe-prime BBS", () => {
    const cases: { algo: "mt19937" | "pcg32" | "bbs"; seed: number }[] = [
      { algo: "mt19937", seed: 42 },
      { algo: "pcg32", seed: 1337 },
      { algo: "bbs", seed: 42 }
    ];
    for (const { algo, seed } of cases) {
      const gen = createGenerator(algo, seed);
      const nums = Array.from({ length: 10000 }, () => gen.next().value as number);
      const audit = runCompleteStatisticalAudit(nums, getOperatingModulus(algo));
      expect(audit.totalTests).toBe(7);
      expect(audit.passedCount).toBe(7);
      expect(audit.overallPassed).toBe(true);
      expect(audit.shannonEntropy).toBeGreaterThan(7.99);
    }
  });

  it("computes accurate Shannon entropy on [0, 1) float datasets and 31-bit generators (regression for P0-5)", () => {
    const gen = createGenerator("mt19937", 123);
    const raw32 = Array.from({ length: 10000 }, () => gen.next().value as number);
    const floats = raw32.map((v) => v / 4294967296);
    const raw31 = raw32.map((v) => v >>> 1);

    expect(calculateShannonEntropy(floats, 1)).toBeGreaterThan(7.99);
    expect(calculateShannonEntropy(raw31, 2147483648)).toBeGreaterThan(7.99);
    expect(calculateShannonEntropy(new Array(1000).fill(0), 4294967296)).toBe(0);
  });

  it("evaluates Poker Test correctly on arbitrary normalized moduli (regression for P0-6)", () => {
    // Ideal uniform integers on [0, 10000) (4-digit scale)
    const gen = createGenerator("mt19937", 99);
    const uniform4Digit = Array.from({ length: 10000 }, () => (gen.next().value as number) % 10000);
    const normalized = uniform4Digit.map((v) => v / 10000);
    const res = pokerTest(normalized);
    expect(res.passed).toBe(true);
    expect(res.summaryData.chiSquare).toBeLessThan(5.9915);
  });

  it("catches split-half drift in Cumulative Sums and Block Frequency even when Monobit is perfectly balanced", () => {
    // 5000 ones followed by 5000 zeroes -> Monobit Sn=0 (P=1.0), but Block Frequency & Cusum must FAIL!
    const bits = new Uint8Array(10000);
    bits.fill(1, 0, 5000);
    bits.fill(0, 5000, 10000);

    const bf = blockFrequencyTest(bits);
    const cs = cumulativeSumsTest(bits);
    expect(bf.passed).toBe(false);
    expect(cs.passed).toBe(false);
  });

  it("handles Middle-Square 4-digit normalization without collapsing to bin 0 (regression for P0-4)", () => {
    const gen = createGenerator("ms", 6752, { msDigits: 4 });
    const vals = Array.from({ length: 200 }, () => gen.next().value as number);
    const mod = getOperatingModulus("ms", { msDigits: 4 });
    const norm = vals.map((v) => v / mod);
    expect(Math.max(...norm)).toBeGreaterThan(0.5);
    const chi = chiSquareTest(norm);
    expect(chi.passed).not.toBe("N/A");
  });

  it("returns N/A cleanly when sample count is below minimum thresholds", () => {
    const small = Array.from({ length: 20 }, (_, i) => i / 20);
    const audit = runCompleteStatisticalAudit(small, 1);
    expect(audit.naCount).toBeGreaterThanOrEqual(3);
  });
});
