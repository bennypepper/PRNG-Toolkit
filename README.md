# PRNG Toolkit: The Science of Chaos

High-performance pseudo-random number generator simulation, visualization, and NIST SP 800-22 statistical hypothesis testing suite.

Developed by **Benny Pepper**  
Repository: [https://github.com/bennypepper/PRNG-Toolkit](https://github.com/bennypepper/PRNG-Toolkit)

---

## Overview

PRNG Toolkit is an interactive computational laboratory designed to evaluate the statistical and geometric qualities of pseudo-random sequences. Digital computers are fundamentally deterministic machines; generating believable randomness requires algorithmic ingenuity. PRNG Toolkit lets researchers, students, and software engineers generate hundreds of thousands of numbers across 7 classical and modern algorithms, examine their spatial lattices in 2D and 3D WebGL, and execute the complete NIST SP 800-22 statistical audit suite in a non-blocking multithreaded environment.

The toolkit features a sterile, distraction-free scientific instrument design with full bilingual support (English and Indonesian), tactile control affordances, and zero layout waste on widescreen displays.

---

## Core Capabilities

### 1. High-Performance Multithreaded Engine
- **Web Worker Architecture**: Generation and statistical auditing run entirely on a background thread. Generating 100,000 to 500,000 samples does not lock the UI thread or drop 60 FPS animations.
- **Real-Time Telemetry**: Real-time progress indicators, stage notifications, and execution time measurements down to sub-millisecond precision.

### 2. Algorithmic Taxonomy (7 Generators)
- **Mersenne Twister (MT19937)**: The industry standard for scientific Monte Carlo simulations, boasting an astronomical period of $2^{19937} - 1 \approx 4.3 \times 10^{6001}$.
- **PCG32 (Permuted Congruential Generator)**: Melissa O'Neill's modern generator combining a 64-bit linear state transition with non-linear output permutation (XSH-RR). Fast, lightweight, and passes BigCrush.
- **Linear Congruential Generator (LCG)**: Derrick Henry Lehmer's foundational recursive linear model with presets for Numerical Recipes, glibc, Java `java.util.Random`, and customizable parameters $(a, c, m)$ satisfying the Hull-Dobell Theorem.
- **RANDU**: The infamous IBM System/360 generator with multiplier $a = 65539$ and modulus $m = 2^{31}$. Demonstrates George Marsaglia's 1968 discovery that LCG points fall onto a very small number of parallel hyperplanes.
- **Xorshift32**: George Marsaglia's fast bitwise shift-register generator with period $2^{32} - 1$.
- **Middle-Square Method**: John von Neumann's 1949 historical generator for ENIAC computations, illustrating early design pitfalls like short loops and premature zero-decay.
- **Blum Blum Shub (BBS)**: Cryptographically secure generator backed by computational reduction to integer factorization hardness ($X_{n+1} = X_n^2 \pmod M$).

### 3. Formal NIST SP 800-22 Statistical Hypothesis Suite
Each test evaluates an explicit Null Hypothesis ($H_0$) against critical significance thresholds ($\alpha = 0.01$):
- **Frequency (Monobit) Test**: Assesses whether the proportion of 0s and 1s approaches the theoretical 50:50 equilibrium via the complementary error function ($\text{erfc}$).
- **Runs Test**: Evaluates bit oscillation frequency to detect premature clustering or unnatural alternation patterns.
- **Chi-Square Uniformity Test**: Quantifies empirical deviation across 10 equiprobable sub-intervals against uniform distribution expectations ($df = 9, \chi^2 \le 16.919$).
- **Serial Autocorrelation Test (Lag-1)**: Tests linear independence between adjacent sequence elements $X_i$ and $X_{i+1}$ using normalized $Z$-scores ($|Z| \le 1.96$).
- **Poker Test**: Evaluates joint 3-digit hand combinations (all distinct ~72%, one pair ~27%, three of a kind ~1%) to verify multinomial probability compliance.
- **Shannon Information Entropy**: Calculates information density per byte; theoretical maximum for ideal uniform random bytes is 8.0000 bits/byte.

### 4. Dual Viewport Visualizers
- **2D Bitmap Noise Visualizer**: Renders high-density square bit matrices in Grayscale and Binary modes. Reveals immediate periodic artifacts, striping, or frozen static blocks.
- **3D Marsaglia Hyperplane Cube (WebGL / Three.js)**: Plots consecutive coordinate triplets $(X_n, X_{n+1}, X_{n+2})$ in unit 3D space. Includes auto-rotation and a dedicated Marsaglia perspective angle button to expose the 15 planar sheets of RANDU.

### 5. Side-by-Side Duel Comparison Mode
Benchmark two arbitrary algorithms head-to-head under an identical seed and sample size. Compare pass/fail tallies, Shannon entropy, execution times, and visual noise canvases in real time.

### 6. External Data Ingestion & Universal Export
- **Custom Dataset Upload**: Upload external `.csv` or `.txt` datasets (minimum 100 samples) to subject proprietary or hardware random sequences to the full NIST audit suite.
- **Multi-Format Export**: Export sequence output and audit reports to CSV, formatted Excel (`.xlsx`), or JSON.

### 7. Bilingual & Accessible Interface
- Instant toggling between **English (EN)** and **Indonesian (ID)** with natural, idiomatic mathematical terminology.
- Clean high-contrast Dark and Light modes.
- Responsive layout fluidly utilizing widescreen displays up to 1600px without artificial sidebar boxing.

---

## Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm or yarn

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
Open [http://localhost:3000](http://localhost:3000) (or the assigned port) in your browser.

### Production Build
```bash
npm run build
npm run start
```

---

## Technical Stack

- **Framework**: Next.js 16 (App Router)
- **Library**: React 19
- **Language**: TypeScript 5
- **Concurrency**: Dedicated Web Worker API
- **3D Graphics**: Three.js (WebGL Canvas)
- **Math Typography**: KaTeX
- **Data Export**: SheetJS (XLSX) and PapaParse
- **Styling**: Tailwind CSS (CSS variables, fluid grid system)

---

## Mathematical References

1. Marsaglia, G. (1968). *Random Numbers Fall Mainly in the Planes*. Proceedings of the National Academy of Sciences, 61(1), 25-28.
2. Rukhin, A., et al. (2010). *A Statistical Test Suite for Random and Pseudorandom Number Generators for Cryptographic Applications*. NIST Special Publication 800-22, Revision 1a.
3. Matsumoto, M., & Nishimura, T. (1998). *Mersenne Twister: A 623-dimensionally equidistributed uniform pseudo-random number generator*. ACM Transactions on Modeling and Computer Simulation, 8(1), 3-30.
4. O'Neill, M. E. (2014). *PCG: A Family of Simple Fast Space-Efficient Statistically Good Algorithms for Random Number Generation*. Harvey Mudd College Computer Science Department Technical Report.

---

## License & Developer

Designed and developed by **Benny Pepper**.  
Licensed under the MIT License.
