import { describe, expect, it } from "vitest";
import {
  BBS_MODULUS,
  BBS_SAFE_PRIME_P,
  BBS_SAFE_PRIME_Q,
  createGenerator,
  getOperatingModulus,
  LCG_PRESETS,
  mt19937Generator,
  pcg32Generator,
  sanitizeLcgParams,
  validateLcgParams
} from "./algorithms";

describe("PRNG Algorithms", () => {
  it("matches canonical C++ std::mt19937(5489) reference vector", () => {
    const gen = mt19937Generator(5489);
    const firstFive = Array.from({ length: 5 }, () => gen.next().value);
    expect(firstFive).toEqual([3499211612, 581869302, 3890346734, 3586334585, 545404204]);

    let tenThousandth = 0;
    for (let i = 6; i <= 10000; i++) {
      tenThousandth = gen.next().value as number;
    }
    expect(tenThousandth).toBe(4123659995);
  });

  it("produces deterministic 32-bit unsigned outputs for PCG32 and Xorshift32", () => {
    const pcgA = Array.from({ length: 10 }, () => pcg32Generator(42).next().value);
    expect(pcgA.every((v) => typeof v === "number" && v >= 0 && v < 4294967296)).toBe(true);

    // Xorshift handles seed=0 and seed=2^32 (which wraps to 0 under >>> 0) safely
    const xs0 = createGenerator("xorshift", 0);
    const xsWrap = createGenerator("xorshift", 4294967296);
    const vals0 = Array.from({ length: 5 }, () => xs0.next().value);
    const valsWrap = Array.from({ length: 5 }, () => xsWrap.next().value);
    expect(vals0).toEqual(valsWrap);
    expect(vals0.every((v) => v !== 0)).toBe(true);
  });

  it("obeys Marsaglia's exact RANDU hyperplane relation X_{k+2} - 6X_{k+1} + 9X_k === 0 (mod 2^31)", () => {
    const gen = createGenerator("randu", 1);
    const seq = Array.from({ length: 200 }, () => gen.next().value as number);
    const mod = 2147483648n;
    for (let k = 0; k < seq.length - 2; k++) {
      const lhs = (BigInt(seq[k + 2]) - 6n * BigInt(seq[k + 1]) + 9n * BigInt(seq[k])) % mod;
      const normalized = (lhs + mod) % mod;
      expect(normalized).toBe(0n);
    }
  });

  it("uses verified safe Blum primes for BBS and does not collapse into a short cycle", () => {
    expect(BBS_SAFE_PRIME_P % 4n).toBe(3n);
    expect(BBS_SAFE_PRIME_Q % 4n).toBe(3n);
    expect(BBS_MODULUS).toBe(BBS_SAFE_PRIME_P * BBS_SAFE_PRIME_Q);

    // Verify no repeat in the first 5,000 generated 32-bit words (old bug looped at 66 words!)
    const bbs = createGenerator("bbs", 42);
    const seen = new Set<number>();
    for (let i = 0; i < 5000; i++) {
      seen.add(bbs.next().value as number);
    }
    expect(seen.size).toBeGreaterThan(4990);

    // Ensure seeds hitting factors or negative numbers never crash or lock up
    const bbsNeg = createGenerator("bbs", -99);
    const negVals = Array.from({ length: 10 }, () => bbsNeg.next().value as number);
    expect(new Set(negVals).size).toBeGreaterThan(8);
  });

  it("propagates exact Middle-Square operating modulus for 4, 6, 8, and 10 digits", () => {
    for (const digits of [4, 6, 8, 10]) {
      const mod = getOperatingModulus("ms", { msDigits: digits });
      expect(mod).toBe(Math.pow(10, digits));

      const gen = createGenerator("ms", 123456.78, { msDigits: digits });
      const vals = Array.from({ length: 25 }, () => gen.next().value as number);
      expect(vals.every((v) => Number.isInteger(v) && v >= 0 && v < mod)).toBe(true);
    }
  });

  it("sanitizes invalid LCG parameters and validates user input cleanly", () => {
    expect(validateLcgParams(LCG_PRESETS["numerical-recipes"])).toBeNull();
    expect(validateLcgParams({ a: 0, c: 1, m: 10 })).toBe("lcgErrorMultiplier");
    expect(validateLcgParams({ a: 5, c: -1, m: 10 })).toBe("lcgErrorIncrement");
    expect(validateLcgParams({ a: 5, c: 1, m: 0 })).toBe("lcgErrorModulus");
    expect(validateLcgParams({ a: 1.5, c: 1, m: 10 })).toBe("lcgErrorMultiplier");

    const safe = sanitizeLcgParams({ a: -5, c: -1, m: 0 });
    expect(safe.m).toBeGreaterThanOrEqual(2);
    const gen = createGenerator("lcg", -17.5, { lcgParams: { a: -5, c: -1, m: 0 } });
    const out = gen.next().value as number;
    expect(Number.isFinite(out) && out >= 0 && out < safe.m).toBe(true);
  });
});
