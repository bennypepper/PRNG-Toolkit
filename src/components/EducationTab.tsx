"use client";

import React from "react";
import { MathFormula } from "./MathFormula";

export const EducationTab: React.FC = () => {
  return (
    <div className="px-6 py-8 sm:px-8 space-y-10 max-w-4xl mx-auto">
      {/* Intro Header */}
      <div className="border-b pb-6" style={{ borderColor: "var(--line)" }}>
        <h2 className="serif text-2xl font-semibold mb-2" style={{ color: "var(--ink)" }}>
          The Science of Chaos: Teori Bilangan Pseudo-Acak
        </h2>
        <p className="text-[13.5px] leading-relaxed mb-3" style={{ color: "var(--ink-soft)" }}>
          Secara fundamental, komputer digital beroperasi pada prinsip deterministik: instruksi yang sama dengan masukan yang sama akan selalu menghasilkan luaran yang identik. Oleh karena itu, komputer tidak mampu menghasilkan keacakan sejati tanpa sensor entropi fisik (seperti desah termal sirkuit atau peluruhan radioaktif).
        </p>
        <p className="text-[13.5px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
          Sebagai gantinya, ilmu komputasi mengandalkan <strong style={{ color: "var(--ink)" }}>Pseudorandom Number Generator (PRNG)</strong>, yaitu algoritma rekursif terukur yang menghasilkan deret bilangan deterministik yang secara statistik tidak dapat dibedakan dari desah acak murni.
        </p>
      </div>

      {/* Section 1: Algoritma */}
      <div className="space-y-6">
        <h3 className="text-base font-semibold border-b pb-2" style={{ color: "var(--ink)", borderColor: "var(--line)" }}>
          1. Anatomi Algoritma PRNG
        </h3>

        {/* Middle Square */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            A. Middle-Square Method (John von Neumann, 1949)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Metode tertua yang dirancang oleh von Neumann untuk simulasi komputasi bom hidrogen pada superkomputer ENIAC. Sebuah bilangan n-digit dikuadratkan, dan n digit tengah diambil sebagai bilangan berikutnya.
          </p>
          <div className="p-3 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <MathFormula math="X_{n+1} = \text{middle}\left(X_n^2\right)" />
          </div>
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            Kelemahan: Sangat rentan terjebak dalam siklus pendek berulang atau konvergensi ke angka nol permanen.
          </p>
        </div>

        {/* LCG */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            B. Linear Congruential Generator (Derrick Henry Lehmer, 1951)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Relasi rekursif linier paling populer dalam sejarah komputasi karena kesederhanaan komputasi aritmetika modularnya:
          </p>
          <div className="p-3 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <MathFormula math="X_{n+1} = (a \cdot X_n + c) \pmod m" />
          </div>
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            Parameter multiplier a, increment c, dan modulus m harus memenuhi Teorema Hull-Dobell untuk mencapai periode penuh m.
          </p>
        </div>

        {/* RANDU */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--fail)" }}>
            C. RANDU dan Skandal Cacat Hiperplanar (IBM, 1960-an)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            RANDU adalah generator bawaan pada mainframe IBM System/360 dengan parameter:
          </p>
          <div className="p-3 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <MathFormula math="a = 65539 = 2^{16} + 3, \quad c = 0, \quad m = 2^{31}" />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Pilihan multiplier tersebut memicu relasi aljabar fatal:
          </p>
          <div className="p-3 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <MathFormula math="X_{k+2} - 6X_{k+1} + 9X_k \equiv 0 \pmod{2^{31}}" />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-faint)" }}>
            Titik-titik koordinat 3D tidak tersebar secara acak dalam ruang, melainkan terperangkap tepat hanya dalam 15 bidang datar hiperplanar (Teorema Marsaglia, 1968).
          </p>
        </div>

        {/* Mersenne Twister */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            D. Mersenne Twister MT19937 (Makoto Matsumoto &amp; Takuji Nishimura, 1997)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Standar industri simulasi ilmiah dengan periode astronomis:
          </p>
          <div className="p-3 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <MathFormula math="T = 2^{19937} - 1 \approx 4.3 \times 10^{6001}" />
          </div>
        </div>

        {/* PCG32 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--pass)" }}>
            E. PCG32 (Melissa O&apos;Neill, 2014)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Memadukan LCG 64-bit dengan fungsi permutasi keluaran non-linier (XSH-RR). Menghasilkan kecepatan tinggi dengan jejak memori sangat kecil dan lulus seluruh uji BigCrush.
          </p>
        </div>

        {/* Blum Blum Shub */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            F. Blum Blum Shub (1986)
          </h4>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Generator kriptografis dengan bukti keamanan berdasarkan kekerasan faktorisasi bilangan semiprime:
          </p>
          <div className="p-3 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <MathFormula math="X_{n+1} = X_n^2 \pmod M, \quad M = p \cdot q" />
          </div>
        </div>
      </div>

      {/* Section 2: NIST Suite */}
      <div className="space-y-6">
        <h3 className="text-base font-semibold border-b pb-2" style={{ color: "var(--ink)", borderColor: "var(--line)" }}>
          2. Protokol Pengujian Statistik NIST SP 800-22
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
          National Institute of Standards and Technology (NIST) menetapkan standar pengujian hipotesis statistik formal untuk mengevaluasi kualitas deret acak:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>Frequency (Monobit) Test</div>
            <p style={{ color: "var(--ink-soft)" }}>Menguji proporsi kemunculan bit 0 dan bit 1 mendekati rasio seimbang 50:50.</p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>P-value &gt;= 0.01</div>
          </div>

          <div className="p-4 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>Runs Test (Osilasi Bit)</div>
            <p style={{ color: "var(--ink-soft)" }}>Menganalisis frekuensi pergantian deretan bit identik berurutan.</p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>P-value &gt;= 0.01</div>
          </div>

          <div className="p-4 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>Chi-Square Uniformity Test</div>
            <p style={{ color: "var(--ink-soft)" }}>Membandingkan frekuensi observasi 10 sub-interval terhadap ekspektasi seragam.</p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>Chi² &lt;= 16.919 (df = 9)</div>
          </div>

          <div className="p-4 rounded border" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
            <div className="font-semibold mb-1" style={{ color: "var(--ink)" }}>Serial Autocorrelation (Lag-1)</div>
            <p style={{ color: "var(--ink-soft)" }}>Mendeteksi korelasi linier antara elemen ke-i dan ke-(i+1).</p>
            <div className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>|Z| &lt;= 1.96</div>
          </div>
        </div>

        {/* Shannon Entropy */}
        <div className="p-4 rounded border space-y-2" style={{ background: "var(--bg-subtle)", borderColor: "var(--line)" }}>
          <div className="text-xs font-semibold" style={{ color: "var(--pass)" }}>
            Entropi Informasi Shannon
          </div>
          <div className="py-1">
            <MathFormula math="H(X) = -\sum_{i=1}^{n} P(x_i) \log_2 P(x_i)" />
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Untuk aliran data byte biner (8-bit per simbol), nilai entropi teoritis maksimum sempurna adalah <strong>8.0000 bit per byte</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};
