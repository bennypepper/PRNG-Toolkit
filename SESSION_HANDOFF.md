# Session Handoff: PRNG Toolkit Overhaul & Portfolio Showcase
Date: 2026-09-10 | Status: Completed (Phase 1 & Phase 2) | Ready for Next Phase

## 1. Goal, Scope & Constraints

### High-Level Objective
Transform the legacy vanilla HTML/JavaScript PRNG toolkit into a high-performance, multithreaded, sterile scientific simulation and NIST SP 800-22 hypothesis testing suite. Deploy the upgraded application, capture high-resolution showcase assets, update the developer portfolio (`personal-website-nextjs`), and sync all repositories.

### Absolute Constraints
- **Zero Emojis**: Strictly prohibited across all UI code, documentation, markdown files, and git commit messages.
- **Zero Em Dashes (`—`)**: Strictly prohibited across all text, comments, code, and documentation.
- **Sterile Scientific Instrument Aesthetic**: Monochromatic foundational palette, Newsreader serif headings, Public Sans body, dark data viewports, zero cookie-cutter AI aesthetic or rounded generic pills.
- **Fluid Widescreen Utilization**: Maximum width container expanded up to 1600px without artificial inner card box constraints.
- **Authentic Bilingual Localization**: Flawless English and natural Indonesian computational mathematics terminology without awkward direct-translation artifacts or translation leakage.
- **Keystatic Schema Compliance**: Description in `personal-website-nextjs` must remain strictly under 600 characters.

---

## 2. Completed Work Across Phases

### Phase 1: PRNG Toolkit Core Engine & Architecture Overhaul (`PRNG-Toolkit`)
- **Technology Stack**: Upgraded to Next.js 16.2.1, React 19, TypeScript, Tailwind CSS, Three.js WebGL, and KaTeX math rendering.
- **Multithreaded Web Worker Engine**: Built `prng.worker.ts` and `usePRNGWorker.ts` custom hook. Sequence generation (up to 100,000 numbers) and all statistical hypothesis testing run completely off the main thread to ensure 60 FPS UI responsiveness.
- **7 PRNG Algorithms Implemented**:
  1. Mersenne Twister (MT19937)
  2. PCG32 (Permuted Congruential Generator)
  3. Linear Congruential Generator (LCG with customizable multiplier, increment, modulus)
  4. RANDU (Historic flawed LCG exhibiting Marsaglia planar clustering)
  5. Xorshift32
  6. Middle-Square Method (John von Neumann, with 4, 6, 8 digit selections)
  7. Blum Blum Shub (Cryptographically secure quadratic residue generator)
- **NIST SP 800-22 Hypothesis Testing Battery**:
  1. Monobit Frequency Test (evaluates single-bit polarity balance via complementary error function $\mathrm{erfc}$)
  2. Runs Test (evaluates oscillation frequency of uninterrupted bit sequences)
  3. Chi-Square Goodness of Fit Test (evaluates uniformity across 10 sub-bins with interactive dual bar charts)
  4. Autocorrelation Test (evaluates lag-1 serial correlation)
  5. Poker Test (evaluates 3-digit combination probabilities: all distinct ~72%, one pair ~27%, three of a kind ~1%)
  6. Shannon Entropy Audit (gauge calculating bits/byte up to theoretical maximum of 8.0)
- **Dual-Engine Visualizers**:
  - 2D Bit-Density Noise Canvas: Real-time 256x256 bitmap canvas rendering grayscale and binary bit states.
  - 3D Marsaglia Hyperplane Lattice Cube: Three.js WebGL point cloud plotting $(X_n, X_{n+1}, X_{n+2})$ triplets in an interactive 3D unit cube, empirically demonstrating Marsaglia Theorem (1968) where RANDU points collapse into 15 parallel planar sheets.
- **Side-by-Side Duel Benchmark**: Dedicated duel comparison tab enabling side-by-side benchmarking of any two PRNG engines simultaneously with live pass/fail scorecards and visual noise comparisons.
- **Data Ingestion & Export**: Support for uploading custom CSV/TXT dataset files (minimum 100 numbers) for NIST audit, and export capabilities to CSV, XLSX, and JSON.
- **Bilingual i18n Engine**: Added comprehensive `translations.ts` dictionary and navbar toggle between English and Indonesian with zero translation leakage across all 11 UI components.
- **UI/UX Polish**: Tactile button feedback (bold active states, underline hover affordances), about section featuring developer profile (Benny Pepper) and repository links, and theme toggle (light/dark modes).

### Phase 2: Repository Sync & Portfolio Integration (`personal-website-nextjs`)
- **Documentation & Repo Details**:
  - Updated `README.md` and `PRD.md` in `PRNG-Toolkit`.
  - Updated GitHub repository description via CLI:
    `High-performance pseudo-random number generator simulation, Marsaglia 3D lattice visualizer, and NIST SP 800-22 statistical hypothesis testing suite.`
- **Showcase Snapshot Generation**:
  - Captured 5 high-resolution 1920x1080 (16:9) snapshots in WebP format using Playwright:
    1. `prng-toolkit-home.webp` (Hero Executive Scorecard, generator controls, parameter inputs)
    2. `prng-toolkit-test-result.webp` (Expanded NIST SP 800-22 hypothesis tests, LaTeX math, Chi-Square bar chart)
    3. `prng-toolkit-duel.webp` (Side-by-side duel benchmark comparing RANDU and PCG32)
    4. `prng-toolkit-education.webp` (Science of Chaos theoretical paper, PRNG taxonomy, and references)
    5. `prng-toolkit-about.webp` (About section with developer Benny Pepper profile and repository link)
  - Installed snapshots directly into `public/project-images/prng-toolkit/`.
- **Portfolio Metadata Update**:
  - Updated `content/projects/prng-toolkit.json` with a 510-character description satisfying Keystatic's 600-character ceiling.
  - Added tech tags: `Next.js 16`, `React 19`, `TypeScript`, `Three.js`, `Web Workers`, `NIST SP 800-22`, `Tailwind CSS`, `KaTeX`.
- **Build Verification & Deployment**:
  - Verified static export build (`cross-env BUILD_MODE=static next build`) successfully generated 10/10 pages with zero errors.
  - Committed and pushed to `main` branch on `personal-website-nextjs` (commit `388eeff`).

---

## 3. Key Repositories & Modified Files

### A. PRNG Toolkit (`C:\Users\Benny Pepper\Documents\GitHub\PRNG-Toolkit`)
- `src/lib/i18n/translations.ts`: Comprehensive bilingual dictionary (ID/EN) for all UI text, math formulas, and descriptions.
- `src/workers/prng.worker.ts`: Web Worker executing sequence generation and 5 NIST SP 800-22 tests.
- `src/hooks/usePRNGWorker.ts`: React hook managing asynchronous Web Worker state and communication.
- `src/components/Navbar.tsx`: Header navigation, language toggle (ID/EN), GitHub icon button, and theme switcher.
- `src/components/ExecutiveScorecard.tsx`: Top audit verdict scorecard, Shannon entropy gauge, execution timing, and export actions.
- `src/components/GeneratorPanel.tsx`: PRNG algorithm selector, seed randomizer, sample size presets, and LCG parameter inputs.
- `src/components/TestResultsList.tsx`: Expandable NIST SP 800-22 statistical test cards, formulas, and metric readouts.
- `src/components/StatChart.tsx`: Chi-Square uniform distribution bar charts.
- `src/components/NoiseCanvas2D.tsx`: High-performance 2D bit noise canvas.
- `src/components/Hyperplane3D.tsx`: Three.js WebGL 3D unit cube visualizer for Marsaglia lattice inspection.
- `src/components/SideBySideDuel.tsx`: Side-by-side dual PRNG comparison tab.
- `src/components/EducationTab.tsx`: Science of Chaos theory documentation and bibliography.
- `src/components/AboutSection.tsx`: Developer profile card (Benny Pepper), core capabilities, and repo links.
- `src/app/page.tsx`: Main page layout managing tab states, worker integration, and 1600px container.
- `README.md`: Updated comprehensive documentation.

### B. Personal Website (`C:\Users\Benny Pepper\Documents\GitHub\personal-website-nextjs`)
- `content/projects/prng-toolkit.json`: Updated metadata, tags, image paths, and description.
- `public/project-images/prng-toolkit/`:
  - `prng-toolkit-home.webp`
  - `prng-toolkit-test-result.webp`
  - `prng-toolkit-duel.webp`
  - `prng-toolkit-education.webp`
  - `prng-toolkit-about.webp`

---

## 4. Test Verification State & Environment
- **PRNG-Toolkit Build**: `npm run build` completed with zero errors using Next.js 16.2.1 Turbopack.
- **Personal Website Build**: `npm run build` (`cross-env BUILD_MODE=static next build`) completed with exit code 0; all 10 static pages exported successfully.
- **Git Status**:
  - `PRNG-Toolkit`: clean working tree, on branch `main`, up to date with `origin/main`.
  - `personal-website-nextjs`: clean working tree, on branch `main`, up to date with `origin/main`.
- **Local Dev Server**: PRNG-Toolkit running on `http://localhost:3040`.

---

## 5. Architectural Decisions & Non-Obvious Context

1. **GitHub Account Flagging Note**:
   - Visiting `https://github.com/bennypepper/PRNG-Toolkit` when logged out or unauthenticated returns HTTP 404.
   - Cause: GitHub's automated anti-spam filter temporarily flagged the account `bennypepper`.
   - The repository exists, is valid, and pushes succeed normally. GitHub Support has been contacted to remove the flag.
2. **Keystatic Character Constraint**:
   - `keystatic.config.ts` enforces `validation: { length: { max: 600 } }` on project descriptions. Any project description exceeding 600 characters fails the static prerender build. The PRNG Toolkit description is calibrated at 510 characters.
3. **16:9 Snapshot Ratio for Carousel**:
   - `ProjectCarousel.jsx` uses `aspect-ratio: 16 / 9` for `.project-thumbnail`. Using 1920x1080 viewport snapshots guarantees zero letterboxing and optimal sharpness without background blur bleeding.
4. **Poker Test 3-Digit Formulation**:
   - The poker test groups numbers into 3-digit sets:
     - All 3 digits distinct ($p = 0.72$)
     - Exactly one pair ($p = 0.27$)
     - Three of a kind ($p = 0.01$)
   - Calculated with degrees of freedom $k - 1 = 2$ and critical value 5.9915 ($\alpha = 0.05$).

---

## 6. Live Production URLs & Deployment State

- **PRNG Toolkit Live Application (Vercel)**:
  `https://prng-toolkit.vercel.app`
  (Deployment: `https://prng-toolkit-773758w73-sharkintheatlantis-5043s-projects.vercel.app`)
  Configured with `vercel.json` framework preset `nextjs`.
- **Personal Portfolio Live Site (Cloudflare Pages)**:
  `https://benedictpepper.xyz`
  (Direct Pages Domain: `https://personal-website-nextjs-8n7.pages.dev`)
  Deployed with latest 1920x1080 sterile screenshots and updated project description.

---

## 7. Next Steps & Prompt for New Chat

### Planned Next Steps
- Implement additional advanced statistical tests if needed (e.g., Matrix Rank test, Approximate Entropy, Discrete Fourier Transform spectral test).
- Verify GitHub account unflagging status with GitHub Support.
- Expand PRNG algorithm library if requested (e.g., ChaCha20 stream cipher mode, SplitMix64).

### Prompt to Continue in New Chat
```text
Continue development on PRNG-Toolkit and personal portfolio.
Please refer to SESSION_HANDOFF.md in PRNG-Toolkit for full architectural context, constraints (strictly zero emojis, strictly zero em dashes, sterile scientific design, authentic bilingual ID/EN), and live deployment states (https://prng-toolkit.vercel.app and https://benedictpepper.xyz).
Both PRNG-Toolkit and personal-website-nextjs are synchronized on main.
```
