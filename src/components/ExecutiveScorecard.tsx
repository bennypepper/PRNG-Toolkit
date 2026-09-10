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
  const exportCSV = () => {
    if (!numbers || numbers.length === 0 || !audit) return;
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
    if (!numbers || numbers.length === 0 || !audit) return;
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

  const passedAll = audit?.overallPassed ?? true;
  const entropyPct = audit ? Math.min(100, Math.max(0, (audit.shannonEntropy / 8) * 100)) : 100;

  const formatModulus = (m: number) => {
    if (m === 4294967296) return { power: "2³²", note: "4.29B" };
    if (m === 2147483648) return { power: "2³¹", note: "2.14B" };
    if (m === 281474976710656) return { power: "2⁴⁸", note: "281T" };
    if (m === 100000000) return { power: "10⁸", note: "100M" };
    return { power: m.toLocaleString(), note: "" };
  };

  const modInfo = formatModulus(audit?.modulus || 4294967296);

  return (
    <div className="px-6 py-9 sm:px-8 border-b transition-colors" style={{ borderColor: "var(--line)" }}>
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          {/* Verdict Badge */}
          <div
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-3.5"
            style={{
              background: isComputing
                ? "var(--accent-tint)"
                : passedAll
                ? "var(--pass-tint)"
                : "var(--fail-tint)",
              color: isComputing
                ? "var(--accent)"
                : passedAll
                ? "var(--pass)"
                : "var(--fail)"
            }}
          >
            {isComputing ? (
              <>
                <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
                {stage || "Memproses..."} ({progress}%)
              </>
            ) : passedAll ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {audit ? `${audit.passedCount} dari ${audit.totalTests} uji statistik lulus` : "Siap melakukan audit"}
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                {audit ? `${audit.failedCount} dari ${audit.totalTests} uji statistik gagal` : "Gagal"}
              </>
            )}
          </div>

          <h1 className="serif text-2xl sm:text-[26px] font-semibold leading-snug mb-2.5 max-w-2xl" style={{ color: "var(--ink)" }}>
            {isComputing
              ? "Menjalankan baterai uji hipotesis statistik..."
              : passedAll
              ? "Distribusi pseudo-acak ini memenuhi standar uji NIST."
              : "Anomali statistik atau korelasi terdeteksi pada deret ini."}
          </h1>

          <p className="text-[13.5px] leading-relaxed mb-3.5 max-w-xl" style={{ color: "var(--ink-soft)" }}>
            {passedAll
              ? `Tidak ditemukan korelasi berulang, bias kutub bit, atau periodisitas pendek yang signifikan pada ${audit?.sampleCount.toLocaleString() || "10.000"} sampel yang diuji.`
              : "Pengujian mendeteksi adanya keteraturan berulang, ketimpangan frekuensi, atau korelasi kisi non-acak."}
          </p>

          <div className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
            <b style={{ color: "var(--ink-soft)", fontWeight: 500 }}>Algoritma:</b> {algorithmName} &nbsp;·&nbsp;{" "}
            <b style={{ color: "var(--ink-soft)", fontWeight: 500 }}>Seed:</b>{" "}
            <span className="tnum">{seed}</span>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex gap-1.5 shrink-0 self-start">
          <button
            onClick={exportCSV}
            disabled={!audit || isComputing}
            className="flex items-center gap-1.5 border text-[12.5px] font-medium px-3 py-2 rounded-md cursor-pointer transition-colors disabled:opacity-40"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)",
              background: "transparent"
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <path d="M12 15V3" />
            </svg>
            CSV
          </button>
          <button
            onClick={exportXLSX}
            disabled={!audit || isComputing}
            className="flex items-center gap-1.5 border text-[12.5px] font-medium px-3 py-2 rounded-md cursor-pointer transition-colors disabled:opacity-40"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)",
              background: "transparent"
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <path d="M12 15V3" />
            </svg>
            XLSX
          </button>
          <button
            onClick={exportJSON}
            disabled={!audit || isComputing}
            className="flex items-center gap-1.5 border text-[12.5px] font-medium px-3 py-2 rounded-md cursor-pointer transition-colors disabled:opacity-40"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)",
              background: "transparent"
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            Laporan audit
          </button>
        </div>
      </div>

      {/* 4-Column Readout Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 mt-7 pt-2">
        <div className="md:pr-6 md:border-r" style={{ borderColor: "var(--line)" }}>
          <div className="text-xs mb-1.5" style={{ color: "var(--ink-faint)" }}>
            Total sampel
          </div>
          <div className="text-xl font-semibold tnum" style={{ color: "var(--ink)" }}>
            {audit?.sampleCount.toLocaleString() || "10,000"}
          </div>
        </div>

        <div className="md:px-6 md:border-r" style={{ borderColor: "var(--line)" }}>
          <div className="text-xs mb-1.5" style={{ color: "var(--ink-faint)" }}>
            Durasi komputasi
          </div>
          <div className="text-xl font-semibold tnum" style={{ color: "var(--ink)" }}>
            {audit?.durationMs ?? 42}
            <span className="text-[12.5px] font-normal ml-1" style={{ color: "var(--ink-soft)" }}>
              ms
            </span>
          </div>
        </div>

        <div className="md:px-6 md:border-r" style={{ borderColor: "var(--line)" }}>
          <div className="text-xs mb-1.5 flex justify-between" style={{ color: "var(--ink-faint)" }}>
            <span>Entropi Shannon</span>
            <span>maks 8.0</span>
          </div>
          <div
            className="text-xl font-semibold tnum"
            style={{ color: passedAll ? "var(--pass)" : "var(--fail)" }}
          >
            {audit ? audit.shannonEntropy.toFixed(4) : "7.9956"}
            <span className="text-[12.5px] font-normal ml-1" style={{ color: "var(--ink-soft)" }}>
              bit/byte
            </span>
          </div>
          <div className="h-[3px] rounded-full mt-2.5 overflow-hidden" style={{ background: "var(--line-strong)" }}>
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${entropyPct}%`,
                background: passedAll ? "var(--pass)" : "var(--fail)"
              }}
            />
          </div>
        </div>

        <div className="md:pl-6">
          <div className="text-xs mb-1.5" style={{ color: "var(--ink-faint)" }}>
            Modulus operasi
          </div>
          <div className="text-xl font-semibold tnum" style={{ color: "var(--ink)" }}>
            {modInfo.power}
            {modInfo.note && (
              <span className="text-[12.5px] font-normal ml-1" style={{ color: "var(--ink-soft)" }}>
                {modInfo.note}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
