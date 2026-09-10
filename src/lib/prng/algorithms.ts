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

export const LCG_PRESETS: Record<string, LCGParams> = {
  "numerical-recipes": { a: 1664525, c: 1013904223, m: 4294967296 },
  "glibc": { a: 1103515245, c: 12345, m: 2147483648 },
  "java": { a: 25214903917, c: 11, m: 281474976710656 },
  "randu": { a: 65539, c: 0, m: 2147483648 },
  "custom": { a: 1664525, c: 1013904223, m: 4294967296 }
};

export interface AlgorithmMetadata {
  id: PRNGAlgorithm;
  name: string;
  category: "Modern High-Period" | "Linear Congruential" | "Bit-Manipulation" | "Historical Educational" | "Cryptographic Foundations";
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
    description: "Algoritma standar industri simulasi ilmiah dengan periode masif dan ekuidistribusi 623 dimensi.",
    period: "2^19937 - 1",
    defaultModulus: 4294967296,
    flawOrCharacteristic: "Lulus hampir seluruh uji statistik standar; tidak aman untuk kriptografi tanpa tempering tambahan."
  },
  pcg32: {
    id: "pcg32",
    name: "PCG32 (Permuted Congruential)",
    category: "Modern High-Period",
    description: "Generasi modern yang memadukan LCG 64-bit dengan permutasi keluaran non-linier untuk kecepatan dan kualitas prima.",
    period: "2^64",
    defaultModulus: 4294967296,
    flawOrCharacteristic: "Lolos uji BigCrush NIST; sangat hemat memori dan tahan korelasi linear."
  },
  lcg: {
    id: "lcg",
    name: "Linear Congruential Generator (LCG)",
    category: "Linear Congruential",
    description: "Formula rekursif klasik X_(n+1) = (aX_n + c) mod m dengan preset standar pustaka komputasi ternama.",
    period: "Hingga m",
    defaultModulus: 4294967296,
    flawOrCharacteristic: "Bit orde rendah memiliki periodisitas sangat pendek; rentan pola kisi Marsaglia."
  },
  randu: {
    id: "randu",
    name: "RANDU (Infamous Flawed LCG)",
    category: "Historical Educational",
    description: "LCG tahun 1960-an buatan IBM (a=65539, c=0, m=2^31) yang terkenal karena cacat hiperplanar berat.",
    period: "2^29",
    defaultModulus: 2147483648,
    flawOrCharacteristic: "Titik-titik 3D terperangkap hanya dalam 15 bidang datar, merusak keandalan simulasi Monte Carlo."
  },
  xorshift: {
    id: "xorshift",
    name: "Xorshift (Marsaglia 32-bit)",
    category: "Bit-Manipulation",
    description: "Generator ultra-cepat berbasis operasi XOR dan bit-shift tanpa perkalian numerik.",
    period: "2^32 - 1",
    defaultModulus: 4294967296,
    flawOrCharacteristic: "Sangat cepat dieksekusi prosesor; menunjukkan kelemahan linearitas pada uji bobot matriks biner."
  },
  ms: {
    id: "ms",
    name: "Middle-Square (von Neumann, 1949)",
    category: "Historical Educational",
    description: "Metode kuadrat tengah historis oleh John von Neumann untuk komputer ENIAC.",
    period: "Variabel (Sangat Pendek)",
    defaultModulus: 100000000,
    flawOrCharacteristic: "Cenderung cepat jatuh ke dalam siklus berulang pendek atau titik nol permanen (zero loop trap)."
  },
  bbs: {
    id: "bbs",
    name: "Blum Blum Shub (BBS)",
    category: "Cryptographic Foundations",
    description: "Generator keamanan kriptografis berbasis kekerasan komputasi faktorisasi bilangan bulat X_(n+1) = X_n^2 mod M.",
    period: "λ(λ(M))",
    defaultModulus: 4294967296,
    flawOrCharacteristic: "Sangat aman secara kriptografi, namun komputasinya lebih berat dibanding generator simulasi biasa."
  }
};

/**
 * 1. Mersenne Twister (MT19937)
 */
export function* mt19937Generator(seed: number): Generator<number, void, unknown> {
  const MT = new Uint32Array(624);
  let index = 0;
  MT[0] = seed >>> 0;

  for (let i = 1; i < 624; i++) {
    const s = MT[i - 1] ^ (MT[i - 1] >>> 30);
    MT[i] = ((((s & 0xffff0000) >>> 16) * 1812433253) << 16) + (s & 0x0000ffff) * 1812433253 + i;
    MT[i] >>>= 0;
  }

  while (true) {
    if (index === 0) {
      for (let i = 0; i < 624; i++) {
        const y = (MT[i] & 0x80000000) + (MT[(i + 1) % 624] & 0x7fffffff);
        MT[i] = MT[(i + 397) % 624] ^ (y >>> 1);
        if (y % 2 !== 0) {
          MT[i] ^= 0x9908b0df;
        }
      }
    }

    let y = MT[index];
    y ^= (y >>> 11);
    y ^= (y << 7) & 0x9d2c5680;
    y ^= (y << 15) & 0xefc60000;
    y ^= (y >>> 18);
    index = (index + 1) % 624;
    yield y >>> 0;
  }
}

/**
 * 2. PCG32 (Permuted Congruential Generator)
 */
export function* pcg32Generator(seed: number): Generator<number, void, unknown> {
  const inc = (1442695040888963407n << 1n) | 1n;
  let state = 0n;
  state = (state * 6364136223846793005n + inc) & 0xffffffffffffffffn;
  state = (state + BigInt(seed >>> 0)) & 0xffffffffffffffffn;
  state = (state * 6364136223846793005n + inc) & 0xffffffffffffffffn;

  while (true) {
    const oldState = state;
    state = (oldState * 6364136223846793005n + inc) & 0xffffffffffffffffn;
    const xsh = Number(((oldState >> 18n) ^ oldState) >> 27n);
    const rot = Number(oldState >> 59n);
    yield ((xsh >>> rot) | (xsh << ((-rot) & 31))) >>> 0;
  }
}

/**
 * 3. Linear Congruential Generator (LCG)
 */
export function* lcgGenerator(seed: number, a: number, c: number, m: number): Generator<number, void, unknown> {
  const bigA = BigInt(a);
  const bigC = BigInt(c);
  const bigM = BigInt(m);
  let x = BigInt(seed >>> 0);

  while (true) {
    x = (bigA * x + bigC) % bigM;
    yield Number(x);
  }
}

/**
 * 4. Xorshift (Marsaglia 32-bit)
 */
export function* xorshiftGenerator(seed: number): Generator<number, void, unknown> {
  let x = (seed === 0 ? 2463534242 : seed) >>> 0;
  while (true) {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    yield x >>> 0;
  }
}

/**
 * 5. Middle-Square (John von Neumann)
 */
export function* middleSquareGenerator(seed: number, digitLength = 8): Generator<number, void, unknown> {
  const len = Math.max(4, Math.min(12, digitLength % 2 === 0 ? digitLength : digitLength + 1));
  let n = BigInt(seed);
  if (n === 0n) n = 1234n;

  while (true) {
    const sq = (n * n).toString().padStart(2 * len, "0");
    const start = Math.floor((sq.length - len) / 2);
    const middleStr = sq.substring(start, start + len);
    const nextVal = BigInt(middleStr);
    n = nextVal;
    yield Number(n);
  }
}

/**
 * 6. Blum Blum Shub (BBS)
 */
export function* bbsGenerator(seed: number): Generator<number, void, unknown> {
  // Gunakan dua bilangan prima Blum yang kongruen dengan 3 mod 4
  const p = 49999n;
  const q = 50023n;
  const M = p * q;
  let s = BigInt((seed % 100000) + 3);
  if (s <= 1n) s = 17n;

  while (true) {
    let word = 0;
    for (let bit = 0; bit < 32; bit++) {
      s = (s * s) % M;
      const b = Number(s & 1n);
      word = (word << 1) | b;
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
  options?: { lcgParams?: LCGParams; msDigits?: number }
): Generator<number, void, unknown> {
  switch (method) {
    case "mt19937":
      return mt19937Generator(seed);
    case "pcg32":
      return pcg32Generator(seed);
    case "lcg": {
      const p = options?.lcgParams || LCG_PRESETS["numerical-recipes"];
      return lcgGenerator(seed, p.a, p.c, p.m);
    }
    case "randu": {
      const p = LCG_PRESETS["randu"];
      return lcgGenerator(seed, p.a, p.c, p.m);
    }
    case "xorshift":
      return xorshiftGenerator(seed);
    case "ms":
      return middleSquareGenerator(seed, options?.msDigits || 8);
    case "bbs":
      return bbsGenerator(seed);
    default:
      return mt19937Generator(seed);
  }
}
