"use client";

import React, { useState } from "react";
import { StatisticalAuditSummary } from "../lib/stats/tests";
import { Translations } from "../lib/i18n/translations";

interface ExecutiveScorecardProps {
  audit: StatisticalAuditSummary | null;
  numbers: number[] | null;
  source: "generator" | "upload";
  algorithmName: string;
  seed: number;
  datasetLabel?: string;
  isComputing: boolean;
  progress: number;
  stage: string;
  onCancel: () => void;
  t: Translations;
}

const MAX_CSV_ROWS = 100000;
const MAX_XLSX_ROWS = 50000;

export const ExecutiveScorecard: React.FC<ExecutiveScorecardProps> = ({
  audit,
  numbers,
  source,
  algorithmName,
  seed,
  datasetLabel,
  isComputing,
  progress,
  stage,
  onCancel,
  t
}) => {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const safeFileSlug = (source === "upload" ? datasetLabel || "external_dataset" : algorithmName)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_")
    .replace(/_+/g, "_")
    .slice(0, 48);

  const exportCSV = () => {
    if (!numbers || numbers.length === 0 || !audit) return;
    const mod = audit.modulus > 0 ? audit.modulus : 1;
    const limit = Math.min(numbers.length, MAX_CSV_ROWS);
    const header = `${t.exportColIndex},${t.exportColRaw},${t.exportColNorm}\n`;
    const rows = new Array<string>(limit);
    for (let i = 0; i < limit; i++) {
      const val = numbers[i];
      const norm = mod === 1 ? val : val / mod;
      rows[i] = `${i + 1},${val},${norm.toFixed(8)}`;
    }
    const blob = new Blob([header + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      source === "upload"
        ? `prng_${safeFileSlug}.csv`
        : `prng_${safeFileSlug}_seed${seed}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    if (numbers.length > MAX_CSV_ROWS) {
      setExportNotice(
        t.exportTruncatedNote(MAX_CSV_ROWS.toLocaleString(), numbers.length.toLocaleString())
      );
    } else {
      setExportNotice(null);
    }
  };

  const exportXLSX = async () => {
    if (!numbers || numbers.length === 0 || !audit) return;
    const { downloadXlsx } = await import("../lib/export/xlsx");
    const mod = audit.modulus > 0 ? audit.modulus : 1;
    const limit = Math.min(numbers.length, MAX_XLSX_ROWS);

    const dataRows: (string | number)[][] = new Array(limit);
    for (let i = 0; i < limit; i++) {
      const val = numbers[i];
      const norm = mod === 1 ? val : val / mod;
      dataRows[i] = [i + 1, val, Number(norm.toFixed(8))];
    }

    const summaryRows: (string | number | boolean)[][] = [
      [
        source === "upload" ? t.metaDataset : t.metaAlgo,
        source === "upload" ? datasetLabel || t.sourceExternalDataset : algorithmName
      ],
      ...(source === "generator" ? [[t.metaSeed, seed]] : []),
      [t.readoutTotalSamples, audit.sampleCount],
      [t.readoutModulus, audit.modulus],
      [t.readoutEntropy, audit.shannonEntropy],
      [t.readoutDuration, `${audit.durationMs} ms`],
      [
        "Overall Status",
        audit.overallPassed ? t.testPassedLabel : t.testFailedLabel
      ],
      ...audit.tests.map((item) => [
        t.testMeta[item.id]?.name || item.id,
        item.passed === true
          ? `${t.testPassedLabel} (${t.formatSummaryMetric(item.summaryData)})`
          : item.passed === false
          ? `${t.testFailedLabel} (${t.formatSummaryMetric(item.summaryData)})`
          : t.testNaLabel
      ])
    ];

    downloadXlsx(
      source === "upload"
        ? `prng_${safeFileSlug}.xlsx`
        : `prng_${safeFileSlug}_seed${seed}.xlsx`,
      [
        {
          name: "PRNG_Data",
          headers: [t.exportColIndex, t.exportColRaw, t.exportColNorm],
          rows: dataRows
        },
        {
          name: "Audit_Summary",
          headers: [t.exportSummaryMetric, t.exportSummaryValue],
          rows: summaryRows
        }
      ]
    );

    if (numbers.length > MAX_XLSX_ROWS) {
      setExportNotice(
        t.exportTruncatedNote(MAX_XLSX_ROWS.toLocaleString(), numbers.length.toLocaleString())
      );
    } else {
      setExportNotice(null);
    }
  };

  const exportJSON = () => {
    if (!audit) return;
    const report = {
      meta: {
        source,
        algorithm: source === "generator" ? algorithmName : undefined,
        seed: source === "generator" ? seed : undefined,
        dataset: source === "upload" ? datasetLabel || t.sourceExternalDataset : undefined,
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
    link.download =
      source === "upload"
        ? `prng_audit_${safeFileSlug}.json`
        : `prng_audit_${safeFileSlug}_seed${seed}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setExportNotice(null);
  };

  const hasAudit = audit !== null;
  const passedAll = audit ? audit.overallPassed : false;
  const entropyPct = audit ? Math.min(100, Math.max(0, (audit.shannonEntropy / 8) * 100)) : 0;

  const formatModulus = (m: number) => {
    if (m === 1) return { power: t.modulusNormalized, note: "" };
    if (m === 4294967296) return { power: "2^32", note: "4.29B" };
    if (m === 2147483648) return { power: "2^31", note: "2.15B" };
    if (m === 281474976710656) return { power: "2^48", note: "281T" };
    if (m === 10000) return { power: "10^4", note: "10K" };
    if (m === 1000000) return { power: "10^6", note: "1M" };
    if (m === 100000000) return { power: "10^8", note: "100M" };
    if (m === 10000000000) return { power: "10^10", note: "10B" };
    return { power: m.toLocaleString(), note: "" };
  };

  const modInfo = audit ? formatModulus(audit.modulus) : null;

  const getStageText = () => {
    switch (stage) {
      case "stageStarting":
        return t.stageStarting;
      case "stageUploading":
        return t.stageUploading;
      case "stageGenerating":
        return t.stageGenerating;
      case "stageAuditing":
        return t.stageAuditing;
      case "stageVisualizing":
        return t.stageVisualizing;
      case "stageCompleted":
        return t.stageCompleted;
      case "stageFailed":
        return t.stageFailed;
      case "stageCanceled":
        return t.stageCanceled;
      default:
        return stage || t.verdictComputing;
    }
  };

  const badgeBg = isComputing
    ? "var(--accent-tint)"
    : !hasAudit
    ? "var(--bg-subtle)"
    : passedAll
    ? "var(--pass-tint)"
    : "var(--fail-tint)";

  const badgeColor = isComputing
    ? "var(--accent)"
    : !hasAudit
    ? "var(--ink-soft)"
    : passedAll
    ? "var(--pass)"
    : "var(--fail)";

  return (
    <div
      className="px-4 py-7 sm:px-10 sm:py-8 border-b transition-colors"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
        <div className="flex-1">
          {/* Status Badge + Cancel */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: badgeBg, color: badgeColor }}
            >
              {isComputing ? (
                <>
                  <svg
                    className="animate-spin"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" />
                  </svg>
                  {getStageText()} ({progress}%)
                </>
              ) : !hasAudit ? (
                <span>{t.verdictReady}</span>
              ) : passedAll ? (
                <>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t.verdictPassed(audit.passedCount, audit.totalTests)}
                </>
              ) : (
                <>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  {t.verdictFailed(audit.failedCount, audit.totalTests)}
                </>
              )}
            </div>

            {isComputing && (
              <button
                type="button"
                onClick={onCancel}
                className="text-xs font-medium px-2.5 py-1 rounded border cursor-pointer transition-all hover:bg-[var(--bg-subtle)]"
                style={{ borderColor: "var(--line-strong)", color: "var(--fail)" }}
              >
                {t.btnCancel}
              </button>
            )}
          </div>

          <h1
            className="serif text-2xl sm:text-[28px] font-semibold leading-tight mb-2 max-w-3xl"
            style={{ color: "var(--ink)" }}
          >
            {isComputing
              ? t.headlineComputing
              : !hasAudit
              ? t.headlineReady
              : passedAll
              ? t.headlinePassed
              : t.headlineFailed}
          </h1>

          <p
            className="text-[13.5px] leading-relaxed mb-3 max-w-2xl"
            style={{ color: "var(--ink-soft)" }}
          >
            {isComputing
              ? t.descComputing
              : !hasAudit
              ? t.descReady
              : passedAll
              ? t.descPassed(audit.sampleCount.toLocaleString())
              : t.descFailed}
          </p>

          <div className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
            {source === "upload" ? (
              <>
                <b style={{ color: "var(--ink-soft)", fontWeight: 500 }}>{t.metaDataset}</b>{" "}
                <span className="font-mono">{datasetLabel || t.sourceExternalDataset}</span>
              </>
            ) : (
              <>
                <b style={{ color: "var(--ink-soft)", fontWeight: 500 }}>{t.metaAlgo}</b>{" "}
                {algorithmName} &nbsp;|&nbsp;{" "}
                <b style={{ color: "var(--ink-soft)", fontWeight: 500 }}>{t.metaSeed}</b>{" "}
                <span className="tnum font-medium">{seed}</span>
              </>
            )}
          </div>
        </div>

        {/* Export Toolbar */}
        <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportCSV}
              disabled={!audit || isComputing}
              className="flex items-center gap-1.5 border text-xs font-semibold px-3 py-2 rounded-md cursor-pointer transition-all hover:bg-[var(--bg-subtle)] active:scale-95 disabled:opacity-30"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink-soft)",
                background: "transparent"
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <path d="M12 15V3" />
              </svg>
              {t.btnCsv}
            </button>
            <button
              type="button"
              onClick={exportXLSX}
              disabled={!audit || isComputing}
              className="flex items-center gap-1.5 border text-xs font-semibold px-3 py-2 rounded-md cursor-pointer transition-all hover:bg-[var(--bg-subtle)] active:scale-95 disabled:opacity-30"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink-soft)",
                background: "transparent"
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <path d="M12 15V3" />
              </svg>
              {t.btnXlsx}
            </button>
            <button
              type="button"
              onClick={exportJSON}
              disabled={!audit || isComputing}
              className="flex items-center gap-1.5 border text-xs font-semibold px-3 py-2 rounded-md cursor-pointer transition-all hover:bg-[var(--bg-subtle)] active:scale-95 disabled:opacity-30"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink-soft)",
                background: "transparent"
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              {t.btnAuditReport}
            </button>
          </div>
          {exportNotice && (
            <span className="text-[11px]" style={{ color: "var(--ink-faint)" }}>
              {exportNotice}
            </span>
          )}
        </div>
      </div>

      {/* Readouts row */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 mt-8 pt-4 border-t"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="md:pr-8 md:border-r" style={{ borderColor: "var(--line)" }}>
          <div className="text-xs mb-1" style={{ color: "var(--ink-faint)" }}>
            {t.readoutTotalSamples}
          </div>
          <div className="text-2xl font-semibold tnum" style={{ color: "var(--ink)" }}>
            {audit ? audit.sampleCount.toLocaleString() : "..."}
          </div>
        </div>

        <div className="md:px-8 md:border-r" style={{ borderColor: "var(--line)" }}>
          <div className="text-xs mb-1" style={{ color: "var(--ink-faint)" }}>
            {t.readoutDuration}
          </div>
          <div className="text-2xl font-semibold tnum" style={{ color: "var(--ink)" }}>
            {audit ? (
              <>
                {audit.durationMs}
                <span className="text-[13px] font-normal ml-1" style={{ color: "var(--ink-soft)" }}>
                  ms
                </span>
              </>
            ) : (
              "..."
            )}
          </div>
        </div>

        <div className="md:px-8 md:border-r" style={{ borderColor: "var(--line)" }}>
          <div className="text-xs mb-1 flex justify-between" style={{ color: "var(--ink-faint)" }}>
            <span>{t.readoutEntropy}</span>
            <span>{t.readoutEntropyMax}</span>
          </div>
          <div
            className="text-2xl font-semibold tnum"
            style={{
              color: !audit ? "var(--ink-faint)" : passedAll ? "var(--pass)" : "var(--fail)"
            }}
          >
            {audit ? (
              <>
                {audit.shannonEntropy.toFixed(4)}
                <span className="text-[13px] font-normal ml-1" style={{ color: "var(--ink-soft)" }}>
                  bit/byte
                </span>
              </>
            ) : (
              "..."
            )}
          </div>
          <div
            className="h-[3px] rounded-full mt-2 overflow-hidden"
            style={{ background: "var(--line-strong)" }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${entropyPct}%`,
                background: !audit
                  ? "var(--ink-faint)"
                  : passedAll
                  ? "var(--pass)"
                  : "var(--fail)"
              }}
            />
          </div>
        </div>

        <div className="md:pl-8">
          <div className="text-xs mb-1" style={{ color: "var(--ink-faint)" }}>
            {t.readoutModulus}
          </div>
          <div className="text-2xl font-semibold tnum" style={{ color: "var(--ink)" }}>
            {modInfo ? (
              <>
                {modInfo.power}
                {modInfo.note && (
                  <span
                    className="text-[13px] font-normal ml-1"
                    style={{ color: "var(--ink-soft)" }}
                  >
                    {modInfo.note}
                  </span>
                )}
              </>
            ) : (
              "..."
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
