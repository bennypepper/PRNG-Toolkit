"use client";

import React from "react";
import { StatisticalAuditSummary } from "../lib/stats/tests";
import * as XLSX from "xlsx";

interface ExecutiveScorecardProps {
  audit: StatisticalAuditSummary | null;
  numbers: number[] | null;
  algorithmName: string;
  seed: number;
  isComputing: boolean;
  progress: number;
  stage: string;
}

export const ExecutiveScorecard: React.FC<ExecutiveScorecardProps> = ({
  audit,
  numbers,
  algorithmName,
  seed,
  isComputing,
  progress,
  stage
}) => {
  if (isComputing) {
    return (
      <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-5 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-blue-400">Komputasi Web Worker Berjalan</span>
          <span className="text-xs font-mono text-slate-300">{progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full bg-blue-500 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-400 font-mono">{stage}</p>
      </div>
    );
  }

  if (!audit) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-center">
        <p className="text-sm text-slate-400">
          Pilih algoritma dan parameter pada panel di bawah, lalu klik <strong>Jalankan Generasi &amp; Audit</strong> untuk melihat hasil analisis.
        </p>
      </div>
    );
  }

  const exportCSV = () => {
    if (!numbers || numbers.length === 0) return;
    const header = "Index,Raw_Value,Normalized_Value\n";
    const rows = numbers
      .slice(0, 100000)
      .map((val, idx) => `${idx + 1},${val},${(val / audit.modulus).toFixed(8)}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `prng_${algorithmName.toLowerCase().replace(/[^a-z0-9]/g, "_")}_seed${seed}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportXLSX = () => {
    if (!numbers || numbers.length === 0) return;
    const data = numbers.slice(0, 50000).map((val, idx) => ({
      Index: idx + 1,
      Nilai_Mentah: val,
      Normalisasi: Number((val / audit.modulus).toFixed(8))
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "PRNG_Data");
    XLSX.writeFile(
      workbook,
      `prng_${algorithmName.toLowerCase().replace(/[^a-z0-9]/g, "_")}_seed${seed}.xlsx`
    );
  };

  const exportJSON = () => {
    if (!audit) return;
    const report = {
      meta: {
        algorithm: algorithmName,
        seed,
        exportedAt: new Date().toISOString()
      },
      audit
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `prng_audit_report_${seed}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const passedAll = audit.overallPassed;
  const entropyPercentage = Math.min(100, Math.max(0, (audit.shannonEntropy / 8) * 100));

  return (
    <div
      className={`rounded-xl border p-5 shadow-lg transition-all ${
        passedAll
          ? "border-emerald-500/40 bg-emerald-950/20"
          : "border-rose-500/40 bg-rose-950/20"
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                passedAll
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                  : "bg-rose-500/20 text-rose-400 border border-rose-500/40"
              }`}
            >
              {passedAll
                ? `${audit.passedCount}/${audit.totalTests} Uji Statistik Lulus`
                : `${audit.failedCount}/${audit.totalTests} Uji Statistik Gagal`}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Algoritma: <strong className="text-slate-200">{algorithmName}</strong> (Seed: {seed})
            </span>
          </div>

          <h2 className="mt-2 text-lg font-bold text-white tracking-tight">
            {passedAll
              ? "Distribusi Pseudo-Acak Memenuhi Standar Uji NIST"
              : "Anomali Statistik atau Pola Non-Acak Terdeteksi"}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            {passedAll
              ? "Tidak ditemukan korelasi berulang, bias kutub bit, atau periodisitas pendek yang signifikan."
              : "Uji mendeteksi adanya keteraturan berulang atau ketidakseimbangan proporsi nilai."}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportCSV}
            className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
          >
            Unduh CSV
          </button>
          <button
            onClick={exportXLSX}
            className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
          >
            Unduh XLSX
          </button>
          <button
            onClick={exportJSON}
            className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
          >
            Laporan Audit (JSON)
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-slate-800/80 pt-4">
        <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
          <span className="text-xs text-slate-400">Total Sampel</span>
          <p className="mt-1 text-base font-bold font-mono text-white">
            {audit.sampleCount.toLocaleString()}
          </p>
        </div>

        <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
          <span className="text-xs text-slate-400">Durasi Komputasi</span>
          <p className="mt-1 text-base font-bold font-mono text-blue-400">
            {audit.durationMs} ms
          </p>
        </div>

        <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Entropi Shannon</span>
            <span className="text-xs font-mono text-slate-400">Max 8.0</span>
          </div>
          <p className="mt-1 text-base font-bold font-mono text-emerald-400">
            {audit.shannonEntropy.toFixed(4)}{" "}
            <span className="text-xs font-normal text-slate-400">bit/byte</span>
          </p>
          <div className="mt-1.5 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500"
              style={{ width: `${entropyPercentage}%` }}
            />
          </div>
        </div>

        <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
          <span className="text-xs text-slate-400">Modulus Operasi</span>
          <p className="mt-1 text-base font-bold font-mono text-slate-200">
            {audit.modulus === 4294967296
              ? "2^32 (4.29B)"
              : audit.modulus === 2147483648
              ? "2^31 (2.14B)"
              : audit.modulus.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};
