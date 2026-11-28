"use client";

import React from "react";
import { MathFormula } from "./MathFormula";
import { Language } from "../lib/i18n/translations";

interface EducationTabProps {
  language: Language;
}

export const EducationTab: React.FC<EducationTabProps> = ({ language }) => {
  const isEn = language === "en";

  return (
    <div className="px-4 py-8 sm:px-12 space-y-10 max-w-5xl mx-auto">
      {/* Intro Header */}
      <div className="border-b pb-6" style={{ borderColor: "var(--line)" }}>
        <h2 className="serif text-2xl font-semibold mb-2" style={{ color: "var(--ink)" }}>
          {isEn
            ? "The Science of Chaos: Pseudo-Random Number Theory"
            : "The Science of Chaos: Teori Bilangan Pseudo-Acak"}
        </h2>
        <p className="text-[13.5px] leading-relaxed mb-3" style={{ color: "var(--ink-soft)" }}>
          {isEn
            ? "Fundamentally, digital computers operate on strictly deterministic logic: identical instructions applied to identical inputs yield identical outputs. Consequently, computers cannot generate true physical randomness without hardware entropy sensors (such as circuit thermal noise or radioactive decay)."
            : "Secara fundamental, komputer digital beroperasi pada prinsip deterministik: instruksi yang sama dengan masukan yang sama akan selalu menghasilkan luaran yang identik. Oleh karena itu, komputer tidak mampu menghasilkan keacakan sejati tanpa sensor entropi fisik (seperti desah termal sirkuit atau peluruhan radioaktif)."}
        </p>
        <p className="text-[13.5px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
          {isEn ? (
            <>
              Instead, computer science employs{" "}
              <strong style={{ color: "var(--ink)" }}>Pseudorandom Number Generators (PRNGs)</strong>,
              deterministic mathematical algorithms designed to produce number streams that are
              statistically indistinguishable from genuine physical noise.
            </>
          ) : (
            <>
              Sebagai gantinya, ilmu komputasi mengandalkan{" "}
              <strong style={{ color: "var(--ink)" }}>Pseudorandom Number Generator (PRNG)</strong>,
              yaitu algoritma rekursif terukur yang menghasilkan deret bilangan deterministik yang secara
              statistik tidak dapat dibedakan dari desah acak murni.
            </>
          )}
        </p>
      </div>

      {/* Section 1: Algorithms */}
      <div className="space-y-6">
        <h3
          className="text-base font-semibold border-b pb-2"
          style={{ color: "var(--ink)", borderColor: "var(--line)" }}
        >
          {isEn ? "1. PRNG Algorithmic Taxonomy (All 7 Generators)" : "1. Anatomi Algoritma PRNG (7 Generator)"}
        </h3>

        {/* Middle Square */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            A. Middle-Square Method (John von Neumann, 1949)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "The earliest computational method designed by von Neumann for Monte Carlo simulations on the ENIAC. An n-digit number is squared, and the middle n digits are extracted as the next pseudo-random number."
              : "Metode tertua yang dirancang oleh von Neumann untuk simulasi Monte Carlo pada komputer ENIAC. Sebuah bilangan n-digit dikuadratkan, dan n digit tengah diambil sebagai bilangan berikutnya."}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="X_{n+1} = \operatorname{middle}\left(X_n^2\right)" />
          </div>
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            {isEn
              ? "Flaw: Highly susceptible to trapping into short repeating cycles or degenerating irreversibly into zeros."
              : "Kelemahan: Sangat rentan terjebak dalam siklus pendek berulang atau konvergensi ke angka nol permanen."}
          </p>
        </div>

        {/* LCG */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            B. Linear Congruential Generator (Derrick Henry Lehmer, 1951)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "The most widely implemented linear recurrence in computing history due to modular arithmetic efficiency:"
              : "Relasi rekursif linier paling populer dalam sejarah komputasi karena efisiensi aritmetika modularnya:"}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="X_{n+1} = (a \cdot X_n + c) \pmod m" />
          </div>
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            {isEn
              ? "Multiplier a, increment c, and modulus m must satisfy the Hull-Dobell Theorem to achieve full period m."
              : "Parameter multiplier a, increment c, dan modulus m harus memenuhi Teorema Hull-Dobell untuk mencapai periode penuh m."}
          </p>
        </div>

        {/* RANDU */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--fail)" }}>
            {isEn
              ? "C. RANDU and the Marsaglia Hyperplane Flaw (IBM, 1960s)"
              : "C. RANDU dan Skandal Cacat Hiperplanar (IBM, 1960-an)"}
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "RANDU was the default generator on IBM System/360 mainframes with parameters:"
              : "RANDU adalah generator bawaan pada mainframe IBM System/360 dengan parameter:"}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="a = 65539 = 2^{16} + 3, \quad c = 0, \quad m = 2^{31}" />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "This specific multiplier choice triggers the fatal algebraic correlation:"
              : "Pilihan multiplier tersebut memicu relasi aljabar fatal:"}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="X_{k+2} - 6X_{k+1} + 9X_k \equiv 0 \pmod{2^{31}}" />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-faint)" }}>
            {isEn
              ? "In 3D coordinate space, triplets do not fill the volume uniformly but collapse into exactly 15 parallel planar sheets (Marsaglia Theorem, 1968)."
              : "Dalam ruang koordinat 3D, triplet tidak tersebar seragam melainkan terperangkap tepat hanya dalam 15 bidang datar paralel (Teorema Marsaglia, 1968)."}
          </p>
        </div>

        {/* Xorshift32 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            D. Xorshift32 (George Marsaglia, 2003)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "A compact linear feedback shift-register generator using three bitwise XOR-shift transitions without multiplication:"
              : "Generator shift-register ringkas berbasis tiga transisi XOR dan bit-shift tanpa perkalian numerik:"}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="x \leftarrow x \oplus (x \ll 13), \quad x \leftarrow x \oplus (x \gg 17), \quad x \leftarrow x \oplus (x \ll 5)" />
          </div>
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            {isEn
              ? "Achieves full non-zero period 2^32 - 1 at single-cycle speed, though linear over GF(2)."
              : "Mencapai periode non-nol penuh 2^32 - 1 dengan kecepatan sangat tinggi, namun tetap linier di atas GF(2)."}
          </p>
        </div>

        {/* Mersenne Twister */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            E. Mersenne Twister MT19937 (Makoto Matsumoto &amp; Takuji Nishimura, 1997)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "Scientific industry standard with an astronomical period based on Mersenne prime 2^19937 - 1 and 623-dimensional equidistribution:"
              : "Standar industri simulasi ilmiah dengan periode astronomis berdasarkan bilangan prima Mersenne 2^19937 - 1 serta ekuidistribusi 623 dimensi:"}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="T = 2^{19937} - 1 \approx 4.3 \times 10^{6001}" />
          </div>
        </div>

        {/* PCG32 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--pass)" }}>
            F. PCG32 (Melissa O&apos;Neill, 2014)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "Permuted Congruential Generator combining a 64-bit LCG state with non-linear XSH-RR output permutation functions. Delivers high statistical quality, compact state footprint, and passes TestU01 BigCrush."
              : "Permuted Congruential Generator yang memadukan state LCG 64-bit dengan fungsi permutasi keluaran non-linier XSH-RR. Hemat memori, cepat, dan lulus seluruh uji TestU01 BigCrush."}
          </p>
        </div>

        {/* Blum Blum Shub */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            G. Blum Blum Shub (Lenore Blum, Manuel Blum, &amp; Michael Shub, 1986)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "Cryptographic generator backed by computational reduction to the quadratic residuosity problem, using two safe Blum primes p, q congruent to 3 mod 4:"
              : "Generator kriptografis berbasis kekerasan masalah residu kuadratik, menggunakan dua prima Blum aman p, q yang kongruen dengan 3 mod 4:"}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="X_{n+1} = X_n^2 \pmod M, \quad M = p \cdot q, \quad p \equiv q \equiv 3 \pmod 4" />
          </div>
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            {isEn
              ? "This toolkit uses verified 64-bit safe Blum primes (128-bit M) for interactive speed while preserving an astronomical cycle length; cryptographic deployments require >= 2048-bit moduli."
              : "Toolkit ini menggunakan prima Blum aman 64-bit terverifikasi (M 128-bit) demi kecepatan interaktif dengan periode sangat panjang; penggunaan kriptografi produksi memerlukan modulus >= 2048-bit."}
          </p>
        </div>
      </div>

      {/* Section 2: Statistical Evaluation Suite */}
      <div className="space-y-6">
        <h3
          className="text-base font-semibold border-b pb-2"
          style={{ color: "var(--ink)", borderColor: "var(--line)" }}
        >
          {isEn
            ? "2. Statistical Hypothesis Suite (NIST SP 800-22 & Classical Tests)"
            : "2. Protokol Uji Hipotesis Statistik (NIST SP 800-22 & Klasik)"}
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
          {isEn
            ? "PRNG Toolkit combines four core bit-level tests from NIST Special Publication 800-22 (evaluated at significance level alpha = 0.01) with three classical numerical simulation tests (alpha = 0.05) and Shannon Information Entropy:"
            : "PRNG Toolkit menggabungkan empat uji biner inti dari NIST Special Publication 800-22 (tingkat signifikansi alpha = 0.01) dengan tiga uji simulasi numerik klasik (alpha = 0.05) serta Entropi Informasi Shannon:"}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              1. Frequency (Monobit) Test (NIST 2.1)
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Evaluates whether the global proportion of 0s and 1s conforms to the 50:50 equilibrium."
                : "Menguji proporsi kemunculan bit 0 dan bit 1 secara global mendekati rasio seimbang 50:50."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              P-value &gt;= 0.01 (alpha = 0.01)
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              2. Block Frequency Test (NIST 2.2)
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Verifies that 1-bit density stays balanced inside every M-bit sub-block (M = 128) via incomplete gamma P-values."
                : "Memeriksa keseimbangan proporsi bit 1 pada setiap blok M-bit (M = 128) menggunakan fungsi gamma tak lengkap."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              P-value &gt;= 0.01 (alpha = 0.01)
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              3. Runs Test (NIST 2.3)
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Analyzes the oscillation count of uninterrupted identical-bit runs to detect clustering or overly rigid switching."
                : "Menganalisis jumlah osilasi untaian bit identik berurutan untuk mendeteksi pengelompokan atau pergantian kaku."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              P-value &gt;= 0.01 (alpha = 0.01)
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              4. Cumulative Sums Test (NIST 2.13)
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Tracks the maximum excursion of the +/-1 partial-sum random walk to catch localized bias missed by global counts."
                : "Mengukur ekskursi maksimum jalan acak kumulatif +1/-1 untuk menangkap drift lokal di awal atau akhir deret."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              P-value &gt;= 0.01 (alpha = 0.01)
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              5. Chi-Square Uniformity Test (Classical)
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Compares empirical counts across 10 equal sub-intervals of [0, 1) against uniform expectation."
                : "Membandingkan frekuensi observasi 10 sub-interval [0, 1) terhadap ekspektasi seragam."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              Chi2 &lt;= 16.919 (df = 9, alpha = 0.05)
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              6. Serial Autocorrelation Lag-1 (Classical)
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Computes exact Pearson lag-1 correlation r1 between X(i) and X(i+1) with Z = r1 * sqrt(n) and scatter visualization."
                : "Menghitung korelasi Pearson lag-1 r1 antara X(i) dan X(i+1) dengan Z = r1 * sqrt(n) beserta grafik pencar."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              |Z| &lt;= 1.96 (alpha = 0.05)
            </div>
          </div>

          <div
            className="p-4 rounded border sm:col-span-2"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              7. Poker Test, 3-Digit Hands (Classical)
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Groups the leading three decimal digits of each normalized [0, 1) value into multinomial poker hands: all distinct (72%), one pair (27%), and three of a kind (1%)."
                : "Mengelompokkan tiga digit desimal terdepan dari setiap nilai ternormalisasi [0, 1) ke dalam kategori poker multinomial: semua beda (72%), satu pasang (27%), dan tiga sejenis (1%)."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              Chi2 &lt;= 5.9915 (df = 2, alpha = 0.05)
            </div>
          </div>
        </div>

        {/* Shannon Entropy */}
        <div
          className="p-4 rounded border space-y-2"
          style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
        >
          <div className="text-xs font-semibold" style={{ color: "var(--pass)" }}>
            {isEn ? "Shannon Information Entropy" : "Entropi Informasi Shannon"}
          </div>
          <div className="py-1">
            <MathFormula math="H(X) = -\sum_{i=1}^{256} P(x_i) \log_2 P(x_i)" />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn ? (
              <>
                Calculated over packed 8-bit symbols from the unbiased extracted bitstream. The
                theoretical maximum for an ideal uniform byte stream is{" "}
                <strong>8.0000 bits per byte</strong>.
              </>
            ) : (
              <>
                Dihitung dari simbol 8-bit yang dikemas langsung dari bitstream tanpa bias padding.
                Nilai maksimum teoretis untuk aliran byte seragam ideal adalah{" "}
                <strong>8.0000 bit per byte</strong>.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
