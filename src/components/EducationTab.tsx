"use client";

import React from "react";
import { MathFormula } from "./MathFormula";

export const EducationTab: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Intro Header */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
        <h2 className="text-xl font-bold text-white tracking-tight">
          The Science of Chaos: Arsitektur &amp; Teori Bilangan Pseudo-Acak
        </h2>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
          Secara fundamental, komputer digital beroperasi pada prinsip deterministik: instruksi yang sama dengan input yang sama akan selalu menghasilkan output yang identik. Oleh karena itu, komputer tidak mampu menghasilkan keacakan sejati tanpa sensor entropi fisik (seperti desah termal sirkuit atau peluruhan radioaktif).
        </p>
        <p className="mt-2 text-sm text-slate-400 leading-relaxed">
          Sebagai gantinya, ilmu komputasi mengandalkan <strong>Pseudorandom Number Generator (PRNG)</strong>, yaitu algoritma matematis terukur yang menghasilkan deret bilangan deterministik yang secara statistik tidak dapat dibedakan dari desah acak murni.
        </p>
      </div>

      {/* Section 1: Algoritma & Formulasi Matematis */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg space-y-6">
        <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">
          1. Anatomi Algoritma PRNG
        </h3>

        {/* Middle Square */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-blue-400">
            A. Middle-Square Method (John von Neumann, 1949)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Metode tertua yang dirancang oleh von Neumann untuk simulasi bom hidrogen pada superkomputer ENIAC. Sebuah bilangan n-digit dikuadratkan, dan n digit tengah diambil sebagai bilangan berikutnya.
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
            <MathFormula math="X_{n+1} = \text{middle}\left(X_n^2\right)" />
          </div>
          <p className="text-xs text-slate-400">
            <strong>Kelemahan:</strong> Sangat rentan terjebak dalam siklus pendek berulang atau konvergensi ke angka nol permanen (zero loop).
          </p>
        </div>

        {/* LCG */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-blue-400">
            B. Linear Congruential Generator (Derrick Henry Lehmer, 1951)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Relasi rekursif linier paling populer dalam sejarah komputasi karena kesederhanaan komputasi aritmetika modularnya.
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
            <MathFormula math="X_{n+1} = (a \cdot X_n + c) \pmod m" />
          </div>
          <p className="text-xs text-slate-400">
            Parameter multiplier <span className="font-mono text-slate-300">a</span>, increment <span className="font-mono text-slate-300">c</span>, dan modulus <span className="font-mono text-slate-300">m</span> harus memenuhi kriteria Teorema Hull-Dobell agar mencapai periode penuh sepanjang <span className="font-mono text-slate-300">m</span>.
          </p>
        </div>

        {/* RANDU */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-rose-400">
            C. RANDU &amp; Skandal Cacat Hiperplanar (IBM, 1960-an)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            RANDU adalah generator bawaan pada mainframe IBM System/360 dengan parameter:
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
            <MathFormula math="a = 65539 = 2^{16} + 3, \quad c = 0, \quad m = 2^{31}" />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Pilihan multiplier <span className="font-mono text-slate-300">a = 2^16 + 3</span> dimaksudkan untuk mengoptimalkan perkalian pergeseran bit (shift-and-add). Namun, pilihan ini memicu relasi aljabar fatal:
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
            <MathFormula math="X_{k+2} - 6X_{k+1} + 9X_k \equiv 0 \pmod{2^{31}}" />
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Relasi ini membuktikan bahwa titik-titik koordinat 3D <span className="font-mono text-slate-300">(X_k, X_k+1, X_k+2)</span> tidak tersebar secara merata dalam ruang, melainkan terperangkap tepat hanya dalam <strong>15 bidang datar hiperplanar</strong>. Ratusan riset ilmiah dan simulasi Monte Carlo pada dekade 1960-1970an menghasilkan kesimpulan keliru akibat cacat RANDU.
          </p>
        </div>

        {/* Mersenne Twister */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-blue-400">
            D. Mersenne Twister MT19937 (Makoto Matsumoto &amp; Takuji Nishimura, 1997)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Generator standar de facto untuk bahasa pemrograman Python, R, Ruby, dan MATLAB. Berbasis Generalized Feedback Shift Register (GFSR) terpelintir dengan periode astronomis:
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
            <MathFormula math="T = 2^{19937} - 1 \approx 4.3 \times 10^{6001}" />
          </div>
          <p className="text-xs text-slate-400">
            MT19937 menjamin ekuidistribusi seragam hingga 623 dimensi, namun tidak aman untuk kriptografi karena keadaan internalnya (624 kata) dapat direkonstruksi dari 624 output berurutan.
          </p>
        </div>

        {/* PCG32 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-emerald-400">
            E. PCG32: Permuted Congruential Generator (Melissa O&apos;Neill, 2014)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Karya terobosan modern yang memadukan keadaan dasar LCG 64-bit dengan fungsi permutasi keluaran non-linier (XSH-RR: xor-shift high, random rotate). Menghasilkan kinerja eksekusi secepat kilat dengan jejak memori sangat kecil (hanya 16 byte state) dan berhasil lulus seluruh baterai uji TestU01 BigCrush.
          </p>
        </div>

        {/* Blum Blum Shub */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-purple-400">
            F. Blum Blum Shub (Lenore Blum, Manuel Blum, &amp; Michael Shub, 1986)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Generator acak kriptografis (CSPRNG) dengan bukti keamanan tereduksi langsung ke tingkat kesulitan komputasional faktorisasi bilangan bulat semiprime kuadratik residu.
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
            <MathFormula math="X_{n+1} = X_n^2 \pmod M, \quad M = p \cdot q" />
          </div>
        </div>
      </div>

      {/* Section 2: Standar Uji Statistik NIST SP 800-22 */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg space-y-6">
        <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">
          2. Protokol Pengujian Statistik NIST SP 800-22
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          National Institute of Standards and Technology (NIST) menetapkan standar pengujian hipotesis statistik formal untuk mengevaluasi kualitas pembangkit bilangan acak kriptografi:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 space-y-1.5">
            <h5 className="font-semibold text-blue-400">Frequency (Monobit) Test</h5>
            <p className="text-slate-300">
              Mengukur apakah proporsi kemunculan bit 0 dan 1 seimbang (mendekati rasio 50:50).
            </p>
            <span className="font-mono text-[11px] text-slate-400 block pt-1">
              Ambang: P-value &gt;= 0.01
            </span>
          </div>

          <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 space-y-1.5">
            <h5 className="font-semibold text-blue-400">Runs Test</h5>
            <p className="text-slate-300">
              Memeriksa apakah pergantian deretan bit berurutan (misal 1111 atau 0000) terjadi dengan kecepatan wajar tanpa kaku atau osilasi berlebih.
            </p>
            <span className="font-mono text-[11px] text-slate-400 block pt-1">
              Ambang: P-value &gt;= 0.01
            </span>
          </div>

          <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 space-y-1.5">
            <h5 className="font-semibold text-blue-400">Chi-Square Uniformity Test</h5>
            <p className="text-slate-300">
              Membagi domain nilai menjadi 10 sub-interval (bin) dan membandingkan selisih antara frekuensi observasi dan ekspektasi seragam.
            </p>
            <span className="font-mono text-[11px] text-slate-400 block pt-1">
              Ambang: Chi-Square &lt;= 16.919 (df = 9, alpha = 0.05)
            </span>
          </div>

          <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 space-y-1.5">
            <h5 className="font-semibold text-blue-400">Serial Autocorrelation (Lag-1)</h5>
            <p className="text-slate-300">
              Mendeteksi korelasi linier antara elemen ke-i dan elemen berikutnya (ke-i+1). Generator acak yang baik memiliki koefisien korelasi mendekati 0.
            </p>
            <span className="font-mono text-[11px] text-slate-400 block pt-1">
              Ambang: |Z| &lt; 1.96 (Tingkat kepercayaan 95%)
            </span>
          </div>
        </div>

        {/* Shannon Entropy */}
        <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 space-y-2">
          <h5 className="font-semibold text-emerald-400 text-xs">
            Teori Informasi: Entropi Shannon
          </h5>
          <p className="text-xs text-slate-300 leading-relaxed">
            Claude Shannon memperkenalkan ukuran ketidakpastian informasi dalam suatu variabel acak diskret:
          </p>
          <div className="py-1">
            <MathFormula math="H(X) = -\sum_{i=1}^{n} P(x_i) \log_2 P(x_i)" />
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Untuk aliran data byte biner (8-bit per simbol), nilai entropi maksimum yang sempurna adalah <strong>8.0000 bit per byte</strong>. Penurunan nilai entropi mengindikasikan adanya redundansi data atau kelemahan prediktabilitas.
          </p>
        </div>
      </div>
    </div>
  );
};
