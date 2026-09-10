"use client";

import React from "react";
import { MathFormula } from "./MathFormula";
import { Language, Translations } from "../lib/i18n/translations";

interface EducationTabProps {
  t: Translations;
  language: Language;
}

export const EducationTab: React.FC<EducationTabProps> = ({ t, language }) => {
  const isEn = language === "en";

  return (
    <div className="px-6 py-8 sm:px-12 space-y-10 max-w-5xl mx-auto">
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

      {/* Section 1: Algoritma */}
      <div className="space-y-6">
        <h3
          className="text-base font-semibold border-b pb-2"
          style={{ color: "var(--ink)", borderColor: "var(--line)" }}
        >
          {isEn ? "1. PRNG Algorithmic Taxonomy" : "1. Anatomi Algoritma PRNG"}
        </h3>

        {/* Middle Square */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            A. Middle-Square Method (John von Neumann, 1949)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "The earliest computational method designed by von Neumann for Monte Carlo simulations of hydrogen bomb dynamics on the ENIAC. An n-digit number is squared, and the middle n digits are extracted as the next pseudo-random number."
              : "Metode tertua yang dirancang oleh von Neumann untuk simulasi komputasi bom hidrogen pada superkomputer ENIAC. Sebuah bilangan n-digit dikuadratkan, dan n digit tengah diambil sebagai bilangan berikutnya."}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="X_{n+1} = \text{middle}\left(X_n^2\right)" />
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
              : "Relasi rekursif linier paling populer dalam sejarah komputasi karena kesederhanaan komputasi aritmetika modularnya:"}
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
              : "Titik-titik koordinat 3D tidak tersebar secara acak dalam ruang, melainkan terperangkap tepat hanya dalam 15 bidang datar hiperplanar (Teorema Marsaglia, 1968)."}
          </p>
        </div>

        {/* Mersenne Twister */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            D. Mersenne Twister MT19937 (Makoto Matsumoto &amp; Takuji Nishimura, 1997)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "Scientific industry standard with an astronomical period based on Mersenne prime 2^19937 - 1:"
              : "Standar industri simulasi ilmiah dengan periode astronomis berdasarkan bilangan prima Mersenne 2^19937 - 1:"}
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
            E. PCG32 (Melissa O&apos;Neill, 2014)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "Permuted Congruential Generator combining a 64-bit LCG state with non-linear output permutation functions (XSH-RR). Delivers high statistical quality, compact state footprint, and passes the entire TestU01 BigCrush battery."
              : "Memadukan LCG 64-bit dengan fungsi permutasi keluaran non-linier (XSH-RR). Menghasilkan kecepatan tinggi dengan jejak memori sangat kecil dan lulus seluruh uji BigCrush."}
          </p>
        </div>

        {/* Blum Blum Shub */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            F. Blum Blum Shub (Lenore Blum, Manuel Blum, &amp; Michael Shub, 1986)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn
              ? "Cryptographically secure generator backed by computational reduction to integer factorization hardness:"
              : "Generator kriptografis dengan bukti keamanan berdasarkan kekerasan faktorisasi bilangan semiprime:"}
          </p>
          <div
            className="p-3 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <MathFormula math="X_{n+1} = X_n^2 \pmod M, \quad M = p \cdot q" />
          </div>
        </div>
      </div>

      {/* Section 2: NIST Suite */}
      <div className="space-y-6">
        <h3
          className="text-base font-semibold border-b pb-2"
          style={{ color: "var(--ink)", borderColor: "var(--line)" }}
        >
          {isEn
            ? "2. NIST SP 800-22 Statistical Evaluation Protocols"
            : "2. Protokol Pengujian Statistik NIST SP 800-22"}
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
          {isEn
            ? "The National Institute of Standards and Technology (NIST) establishes formal hypothesis testing batteries to evaluate whether a bit sequence exhibits statistical properties indistinguishable from a true random generator:"
            : "National Institute of Standards and Technology (NIST) menetapkan standar pengujian hipotesis statistik formal untuk mengevaluasi kualitas deret acak:"}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              {isEn ? "Frequency (Monobit) Test" : "Frequency (Monobit) Test"}
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Evaluates whether the proportion of 0s and 1s conforms to the 50:50 theoretical equilibrium."
                : "Menguji proporsi kemunculan bit 0 dan bit 1 mendekati rasio seimbang 50:50."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              P-value &gt;= 0.01
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              {isEn ? "Runs Test (Bit Oscillations)" : "Runs Test (Osilasi Bit)"}
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Analyzes the frequency of alternating runs of identical bits to detect clustering or premature stagnation."
                : "Menganalisis frekuensi pergantian deretan bit identik berurutan."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              P-value &gt;= 0.01
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              {isEn ? "Chi-Square Uniformity Test" : "Chi-Square Uniformity Test"}
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Compares empirical observations across 10 discrete sub-intervals against uniform distribution expectations."
                : "Membandingkan frekuensi observasi 10 sub-interval terhadap ekspektasi seragam."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              Chi2 &lt;= 16.919 (df = 9)
            </div>
          </div>

          <div
            className="p-4 rounded border"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}
          >
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>
              {isEn ? "Serial Autocorrelation (Lag-1)" : "Serial Autocorrelation (Lag-1)"}
            </div>
            <p style={{ color: "var(--ink-soft)" }}>
              {isEn
                ? "Detects linear correlation between adjacent sequence elements X(i) and X(i+1)."
                : "Mendeteksi korelasi linier antara elemen ke-i dan ke-(i+1)."}
            </p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>
              |Z| &lt;= 1.96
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
            <MathFormula math="H(X) = -\sum_{i=1}^{n} P(x_i) \log_2 P(x_i)" />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {isEn ? (
              <>
                For 8-bit symbol streams, the theoretical maximum entropy of a pure uniform source is{" "}
                <strong>8.0000 bits per byte</strong>.
              </>
            ) : (
              <>
                Untuk aliran data byte biner (8-bit per simbol), nilai entropi teoritis maksimum
                sempurna adalah <strong>8.0000 bit per byte</strong>.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
