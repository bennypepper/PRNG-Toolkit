<p align="center">
  <img src="docs/screenshots/workbench.png" alt="PRNG Toolkit Generator and Statistical Audit" width="49%" />
  <img src="docs/screenshots/duel-dark.png" alt="PRNG Toolkit Side-by-Side Duel Comparison" width="49%" />
</p>

# PRNG Toolkit: The Science of Chaos

High-performance pseudo-random number generator simulation, Marsaglia 3D hyperplane lattice visualizer, and statistical hypothesis testing suite (NIST SP 800-22 core tests and classical simulation diagnostics).

Live Demo: [https://prng-toolkit.vercel.app](https://prng-toolkit.vercel.app)  
Developed by **Benny Pepper**  
Repository: [https://github.com/bennypepper/PRNG-Toolkit](https://github.com/bennypepper/PRNG-Toolkit)

---

## Overview

PRNG Toolkit is an interactive computational laboratory designed to evaluate the statistical and geometric qualities of pseudo-random sequences. Digital computers are strictly deterministic machines; generating statistically convincing randomness requires careful algorithmic design. PRNG Toolkit lets researchers, students, and engineers generate up to 200,000 samples across 7 classical and modern algorithms, inspect their 2D bit-density noise and 3D Marsaglia lattices in WebGL, and execute 7 formal statistical hypothesis tests plus Shannon entropy in non-blocking Web Workers.

The interface follows a sterile scientific instrument aesthetic with bilingual support (English and Indonesian), light and dark modes, zero layout waste on widescreen displays up to 1600px, and full keyboard accessibility.

---

## Core Capabilities

### 1. Multithreaded Web Worker Engine
- **Non-Blocking Computation**: Sequence generation (100 to 200,000 samples), external dataset auditing, and side-by-side duels run on dedicated Web Workers with real-time progress reporting and instant cancellation.
- **Direct Bitstream Engine**: Unbiased bit extraction avoids zero-padded MSB distortion across 31-bit, 32-bit, 48-bit, decimal, and floating-point datasets.

### 2. Algorithmic Taxonomy (7 Generators)
- **Mersenne Twister (MT19937)**: Scientific simulation standard with period $2^{19937} - 1 \approx 4.3 \times 10^{6001}$, verified against the canonical C++ `std::mt19937(5489)` reference vector (10,000th output `4123659995`).
- **PCG32 (Permuted Congruential Generator)**: Melissa O'Neill's 64-bit LCG state with non-linear XSH-RR output permutation. Compact, fast, and passes TestU01 BigCrush.
- **Linear Congruential Generator (LCG)**: Lehmer's recurrence $X_{n+1} = (a X_n + c) \bmod m$ with presets for Numerical Recipes, glibc, Java `java.util.Random`, RANDU, and validated custom parameters $(a, c, m)$.
- **RANDU**: The infamous 1960s IBM System/360 LCG ($a = 65539, c = 0, m = 2^{31}$) exhibiting George Marsaglia's 1968 hyperplane collapse ($X_{k+2} - 6X_{k+1} + 9X_k \equiv 0 \pmod{2^{31}}$) onto 15 parallel 3D planes.
- **Xorshift32**: George Marsaglia's bitwise XOR-shift register generator with period $2^{32} - 1$.
- **Middle-Square Method**: John von Neumann's 1949 ENIAC generator with selectable 4, 6, 8, or 10-digit extraction and matching $10^d$ operating modulus.
- **Blum Blum Shub (BBS)**: Quadratic residue generator ($X_{n+1} = X_n^2 \bmod M$) using two verified 64-bit safe Blum primes ($p \equiv q \equiv 3 \pmod 4$, educational 128-bit modulus $M$ for fast interactive execution with coprime seed enforcement).

### 3. Statistical Hypothesis Testing Suite (7 Tests + Shannon Entropy)

| Test | Standard | Significance | Decision Criterion |
|---|---|---|---|
| **Frequency (Monobit) Test** | NIST SP 800-22 §2.1 | $\alpha = 0.01$ | $P \ge 0.01$ via $\operatorname{erfc}(s_{obs}/\sqrt{2})$ |
| **Block Frequency Test** | NIST SP 800-22 §2.2 | $\alpha = 0.01$ | $P \ge 0.01$ via $\operatorname{igamc}(N/2, \chi^2/2)$, $M = 128$ bits |
| **Runs Test** | NIST SP 800-22 §2.3 | $\alpha = 0.01$ | $P \ge 0.01$ and $|\pi - 0.5| < 2/\sqrt{n}$ |
| **Cumulative Sums (Forward)** | NIST SP 800-22 §2.13 | $\alpha = 0.01$ | $P \ge 0.01$ on maximum random-walk excursion $z$ |
| **Chi-Square Uniformity** | Classical (10-bin) | $\alpha = 0.05$ | $\chi^2 \le 16.919$ ($df = 9$) with observed vs expected chart |
| **Serial Autocorrelation (Lag-1)** | Classical (Pearson $r_1$) | $\alpha = 0.05$ | $|Z| \le 1.96$ where $Z = r_1\sqrt{n}$, with lag-1 scatter plot |
| **Poker Test (3-Digit Hands)** | Classical (Knuth / Banks) | $\alpha = 0.05$ | $\chi^2 \le 5.9915$ ($df = 2$: 72% distinct, 27% pair, 1% triple) |
| **Shannon Information Entropy** | Information Theory | Diagnostic | 0.0000 to 8.0000 bits/byte over packed unbiased bitstream |

### 4. Dual Viewport Visualizers
- **2D Bitmap Noise Visualizer**: Renders 256x256 or 512x512 Grayscale and Binary bit-density maps to reveal stripes, periodicity, or frozen blocks.
- **3D Marsaglia Hyperplane Cube (WebGL / Three.js)**: Dynamically loaded 3D unit cube plotting up to 12,000 overlapping triplets $(X_n, X_{n+1}, X_{n+2})$ with auto-rotate, touch/mouse rotation, WebGL fallback, and an edge-on Marsaglia View button calibrated to RANDU's 15 planes.

### 5. Parallel Side-by-Side Duel Mode
Benchmark any two algorithms head-to-head in parallel Web Workers under an identical seed and configurable sample size (1k, 10k, 50k, 100k).

### 6. External Data Ingestion & Zero-Dependency Export
- **Custom Dataset Upload**: Upload `.csv` or `.txt` files (min 100 non-negative samples, max 10 MB). Automatically recognizes re-imported PRNG Toolkit CSV columns (`Raw_Value`, `Normalized_Value`) without flattening row indices.
- **Multi-Format Export**: Export samples and audit summaries to CSV, native OOXML Excel (`.xlsx` via zero-dependency SpreadsheetML generator with formula-injection protection), or JSON.

---

## Getting Started

### Prerequisites
- Node.js 20 or later (Node 22 recommended)
- npm

### Installation
```bash
git clone https://github.com/bennypepper/PRNG-Toolkit.git
cd PRNG-Toolkit
npm install
```

### Development Server
```bash
npm run dev
```
Open [http://localhost:3040](http://localhost:3040) in your browser.

### Quality Checks & Production Build
```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

---

## Technical Stack

- **Framework**: Next.js 16 (App Router, self-hosted `next/font/google`, strict CSP & security headers)
- **UI**: React 19, TypeScript 5, Tailwind CSS 4
- **Concurrency**: Dedicated Web Workers
- **Visualizations**: Three.js (WebGL, dynamically loaded) and Chart.js 4 (Bar & Scatter)
- **Math Typography**: KaTeX
- **Data I/O**: PapaParse (lazy-loaded) and built-in OOXML `.xlsx` writer
- **Testing & CI**: Vitest, ESLint 9 flat config, GitHub Actions

---

## Mathematical References

1. Marsaglia, G. (1968). *Random Numbers Fall Mainly in the Planes*. Proceedings of the National Academy of Sciences, 61(1), 25-28.
2. Rukhin, A., et al. (2010). *A Statistical Test Suite for Random and Pseudorandom Number Generators for Cryptographic Applications*. NIST Special Publication 800-22, Revision 1a.
3. Matsumoto, M., & Nishimura, T. (1998). *Mersenne Twister: A 623-dimensionally equidistributed uniform pseudo-random number generator*. ACM Transactions on Modeling and Computer Simulation, 8(1), 3-30.
4. O'Neill, M. E. (2014). *PCG: A Family of Simple Fast Space-Efficient Statistically Good Algorithms for Random Number Generation*. Harvey Mudd College Computer Science Department Technical Report.
5. Blum, L., Blum, M., & Shub, M. (1986). *A Simple Unpredictable Pseudo-Random Number Generator*. SIAM Journal on Computing, 15(2), 364-383.

---

## License & Developer

Designed and developed by **Benny Pepper**.  
Licensed under the MIT License.
