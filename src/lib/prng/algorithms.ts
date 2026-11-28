export type PRNGAlgorithm =
  | "mt19937"
  | "pcg32"
  | "lcg"
  | "xorshift"
  | "ms"
  | "randu"
  | "bbs";

export interface LCGParams {
  a: number;
  c: number;
  m: number;
}

export interface GeneratorOptions {
  lcgParams?: LCGParams;
  msDigits?: number;
}

export const LCG_PRESETS: Record<string, LCGParams> = {
  "numerical-recipes": { a: 1664525, c: 1013904223, m: 4294967296 },
  glibc: { a: 1103515245, c: 12345, m: 2147483648 },
  java: { a: 25214903917, c: 11, m: 281474976710656 },
  randu: { a: 65539, c: 0, m: 2147483648 },
  custom: { a: 1664525, c: 1013904223, m: 4294967296 }
};

export interface AlgorithmMetadata {
  id: PRNGAlgorithm;
  name: string;
  category:
    | "Modern High-Period"
    | "Linear Congruential"
    | "Bit-Manipulation"
    | "Historical Educational"
    | "Cryptographic Foundations";
  description: string;
  period: string;
  defaultModulus: number;
  flawOrCharacteristic: string;
}

export const ALGORITHM_METADATA: Record<PRNGAlgorithm, AlgorithmMetadata> = {
  mt19937: {
    id: "mt19937",
    name: "Mersenne Twister (MT19937)",
    category: "Modern High-Period",
    description:
      "Scientific simulation industry standard with massive period and 623-dimensional equidistribution.",
    period: "2^19937 - 1",
    defaultModulus: 4294967296,
    flawOrCharacteristic:
      "Passes standard statistical suites; not cryptographically secure because state can be recovered from 624 outputs."
  },
  pcg32: {
    id: "pcg32",
    name: "PCG32 (Permuted Congruential)",
    category: "Modern High-Period",
    description:
      "Modern generator pairing a 64-bit LCG state with non-linear XSH-RR output permutation.",
    period: "2^64",
    defaultModulus: 4294967296,
    flawOrCharacteristic:
      "Passes TestU01 BigCrush with a tiny 64-bit state and strong resistance to linear correlations."
  },
  lcg: {
    id: "lcg",
    name: "Linear Congruential Generator (LCG)",
    category: "Linear Congruential",
    description:
      "Classic recurrence X_(n+1) = (a * X_n + c) mod m with configurable parameters and standard library presets.",
    period: "Up to m",
    defaultModulus: 4294967296,
    flawOrCharacteristic:
      "Low-order bits exhibit short periods when m is a power of two; susceptible to Marsaglia lattice clustering."
  },
  randu: {
    id: "randu",
    name: "RANDU (Infamous Flawed LCG)",
    category: "Historical Educational",
    description:
      "1960s IBM System/360 LCG (a=65539, c=0, m=2^31) infamous for catastrophic 3D hyperplane collapse.",
    period: "2^29",
    defaultModulus: 2147483648,
    flawOrCharacteristic:
      "3D triplets fall onto exactly 15 parallel planes; requires an odd non-zero seed to avoid even-output collapse."
  },
  xorshift: {
    id: "xorshift",
    name: "Xorshift (Marsaglia 32-bit)",
    category: "Bit-Manipulation",
    description:
      "Ultra-fast shift-register generator relying solely on XOR and bit-shift operations.",
    period: "2^32 - 1",
    defaultModulus: 4294967296,
    flawOrCharacteristic:
      "Extremely fast in hardware and software; exhibits GF(2) linearity detectable by binary matrix rank tests."
  },
  ms: {
    id: "ms",
    name: "Middle-Square (von Neumann, 1949)",
    category: "Historical Educational",
    description:
      "Historical middle-square method designed by John von Neumann for ENIAC Monte Carlo calculations.",
    period: "Variable (Very Short)",
    defaultModulus: 100000000,
    flawOrCharacteristic:
      "Rapidly collapses into short repeating cycles or degenerates permanently to zero (zero-loop trap)."
  },
  bbs: {
    id: "bbs",
    name: "Blum Blum Shub (BBS)",
    category: "Cryptographic Foundations",
    description:
      "Quadratic residue generator X_(n+1) = X_n^2 mod M using verified 64-bit safe Blum primes (128-bit demonstration modulus).",
    period: "lambda(lambda(M))",
    defaultModulus: 4294967296,
    flawOrCharacteristic:
      "Provably reduced to quadratic residuosity hardness; this educational 128-bit modulus illustrates the algorithm without production 2048-bit key overhead."
  }
};

/**
 * Verified 64-bit safe Blum primes:
 * p = 2*p' + 1 and q = 2*q' + 1 where p, p', q, q' are prime and p === q === 3 (mod 4).
 * M = p * q is ~127 bits, giving an enormous period while remaining fast in JS BigInt.
 */
export const BBS_SAFE_PRIME_P = 9223372036854876599n;
export const BBS_SAFE_PRIME_Q = 9223372036855277243n;
export const BBS_MODULUS = BBS_SAFE_PRIME_P * BBS_SAFE_PRIME_Q;

export function sanitizeSeed(seed: number, fallback = 42): number {
  if (!Number.isFinite(seed)) return fallback;
  return Math.trunc(seed);
}

export function sanitizeMsDigits(digitLength?: number): number {
  if (!Number.isFinite(digitLength)) return 8;
  const truncated = Math.trunc(digitLength as number);
  const even = truncated % 2 === 0 ? truncated : truncated + 1;
  return Math.max(4, Math.min(10, even));
}

export function validateLcgParams(params: LCGParams): string | null {
  if (!Number.isFinite(params.a) || !Number.isInteger(params.a) || params.a < 1) {
    return "lcgErrorMultiplier";
  }
  if (!Number.isFinite(params.c) || !Number.isInteger(params.c) || params.c < 0) {
    return "lcgErrorIncrement";
  }
  if (
    !Number.isFinite(params.m) ||
    !Number.isInteger(params.m) ||
    params.m < 2 ||
    params.m > Number.MAX_SAFE_INTEGER
  ) {
    return "lcgErrorModulus";
  }
  return null;
}

export function sanitizeLcgParams(params?: LCGParams): LCGParams {
  const fallback = LCG_PRESETS["numerical-recipes"];
  if (!params) return { ...fallback };
  const a = Number.isFinite(params.a) && params.a >= 1 ? Math.trunc(params.a) : fallback.a;
  const c = Number.isFinite(params.c) && params.c >= 0 ? Math.trunc(params.c) : fallback.c;
  const m =
    Number.isFinite(params.m) && params.m >= 2 && params.m <= Number.MAX_SAFE_INTEGER
      ? Math.trunc(params.m)
      : fallback.m;
  return { a, c, m };
}

export function getOperatingModulus(
  method: PRNGAlgorithm,
  options?: GeneratorOptions
): number {
  if (method === "lcg") {
    return sanitizeLcgParams(options?.lcgParams).m;
  }
  if (method === "ms") {
    return Math.pow(10, sanitizeMsDigits(options?.msDigits));
  }
  return ALGORITHM_METADATA[method]?.defaultModulus || 4294967296;
}

function bigIntGcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x;
}

/**
 * 1. Mersenne Twister (MT19937)
 * Matches canonical C++ std::mt19937(5489) test vector (10,000th output = 4123659995).
 */
export function* mt19937Generator(seed: number): Generator<number, void, unknown> {
  const MT = new Uint32Array(624);
  let index = 0;
  MT[0] = sanitizeSeed(seed) >>> 0;

  for (let i = 1; i < 624; i++) {
    const s = MT[i - 1] ^ (MT[i - 1] >>> 30);
    MT[i] = (Math.imul(s, 1812433253) + i) >>> 0;
  }

  while (true) {
    if (index === 0) {
      for (let i = 0; i < 624; i++) {
        const y = ((MT[i] & 0x80000000) | (MT[(i + 1) % 624] & 0x7fffffff)) >>> 0;
        MT[i] = MT[(i + 397) % 624] ^ (y >>> 1);
        if ((y & 1) !== 0) {
          MT[i] ^= 0x9908b0df;
        }
      }
    }

    let y = MT[index];
    y ^= y >>> 11;
    y ^= (y << 7) & 0x9d2c5680;
    y ^= (y << 15) & 0xefc60000;
    y ^= y >>> 18;
    index = (index + 1) % 624;
    yield y >>> 0;
  }
}

/**
 * 2. PCG32 (Permuted Congruential Generator, XSH-RR)
 */
export function* pcg32Generator(seed: number): Generator<number, void, unknown> {
  const inc = (1442695040888963407n << 1n) | 1n;
  let state = 0n;
  state = (state * 6364136223846793005n + inc) & 0xffffffffffffffffn;
  state = (state + BigInt(sanitizeSeed(seed) >>> 0)) & 0xffffffffffffffffn;
  state = (state * 6364136223846793005n + inc) & 0xffffffffffffffffn;

  while (true) {
    const oldState = state;
    state = (oldState * 6364136223846793005n + inc) & 0xffffffffffffffffn;
    const xsh = Number(((oldState >> 18n) ^ oldState) >> 27n) >>> 0;
    const rot = Number(oldState >> 59n);
    yield ((xsh >>> rot) | (xsh << ((-rot) & 31))) >>> 0;
  }
}

/**
 * 3. Linear Congruential Generator (LCG)
 */
export function* lcgGenerator(
  seed: number,
  a: number,
  c: number,
  m: number
): Generator<number, void, unknown> {
  const safe = sanitizeLcgParams({ a, c, m });
  const bigA = BigInt(safe.a);
  const bigC = BigInt(safe.c);
  const bigM = BigInt(safe.m);
  const safeSeed = BigInt(Math.abs(sanitizeSeed(seed)));
  let x = safeSeed % bigM;

  while (true) {
    x = (bigA * x + bigC) % bigM;
    yield Number(x);
  }
}

/**
 * 4. Xorshift (Marsaglia 32-bit)
 */
export function* xorshiftGenerator(seed: number): Generator<number, void, unknown> {
  let x = sanitizeSeed(seed) >>> 0;
  if (x === 0) x = 2463534242;
  while (true) {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    yield x >>> 0;
  }
}

/**
 * 5. Middle-Square (John von Neumann, 1949)
 */
export function* middleSquareGenerator(
  seed: number,
  digitLength = 8
): Generator<number, void, unknown> {
  const len = sanitizeMsDigits(digitLength);
  const mod = 10n ** BigInt(len);
  let n = BigInt(Math.abs(sanitizeSeed(seed, 1234))) % mod;
  if (n === 0n) n = 1234n % mod;

  while (true) {
    const sq = (n * n).toString().padStart(2 * len, "0");
    const start = Math.floor((sq.length - len) / 2);
    const middleStr = sq.substring(start, start + len);
    n = BigInt(middleStr);
    yield Number(n);
  }
}

/**
 * 6. Blum Blum Shub (BBS)
 * Uses verified 64-bit safe Blum primes (M ~ 2^127) and enforces gcd(s, M) === 1.
 */
export function* bbsGenerator(seed: number): Generator<number, void, unknown> {
  const M = BBS_MODULUS;
  let s = BigInt(Math.abs(sanitizeSeed(seed, 42))) % M;
  if (s < 2n) s += 3n;
  while (bigIntGcd(s, M) !== 1n) {
    s = (s + 1n) % M;
    if (s < 2n) s = 3n;
  }

  // Initial quadratic residue X_0 = s^2 mod M
  s = (s * s) % M;

  while (true) {
    let word = 0;
    for (let bit = 0; bit < 32; bit++) {
      s = (s * s) % M;
      word = (word << 1) | Number(s & 1n);
    }
    yield word >>> 0;
  }
}

/**
 * Main Generator Dispatcher
 */
export function createGenerator(
  method: PRNGAlgorithm,
  seed: number,
  options?: GeneratorOptions
): Generator<number, void, unknown> {
  switch (method) {
    case "mt19937":
      return mt19937Generator(seed);
    case "pcg32":
      return pcg32Generator(seed);
    case "lcg": {
      const p = sanitizeLcgParams(options?.lcgParams);
      return lcgGenerator(seed, p.a, p.c, p.m);
    }
    case "randu": {
      const p = LCG_PRESETS.randu;
      return lcgGenerator(seed, p.a, p.c, p.m);
    }
    case "xorshift":
      return xorshiftGenerator(seed);
    case "ms":
      return middleSquareGenerator(seed, sanitizeMsDigits(options?.msDigits));
    case "bbs":
      return bbsGenerator(seed);
    default:
      return mt19937Generator(seed);
  }
}
