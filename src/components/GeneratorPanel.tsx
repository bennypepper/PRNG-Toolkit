"use client";

import React, { useState } from "react";
import {
  PRNGAlgorithm,
  LCGParams,
  LCG_PRESETS,
  ALGORITHM_METADATA,
  validateLcgParams
} from "../lib/prng/algorithms";
import {
  DatasetParseError,
  MAX_UPLOAD_BYTES,
  parseNumericRows
} from "../lib/import/csv";
import { Translations } from "../lib/i18n/translations";

interface GeneratorPanelProps {
  onRunGenerate: (
    algorithm: PRNGAlgorithm,
    seed: number,
    count: number,
    lcgParams?: LCGParams,
    msDigits?: number
  ) => void;
  onRunAuditUploaded: (numbers: number[], modulus: number, filename: string) => void;
  isComputing: boolean;
  selectedAlgorithm: PRNGAlgorithm;
  setSelectedAlgorithm: (algo: PRNGAlgorithm) => void;
  seed: number;
  setSeed: (s: number) => void;
  sampleCount: number;
  setSampleCount: (c: number) => void;
  t: Translations;
}

const MIN_SAMPLES = 100;
const MAX_SAMPLES = 200000;

export const GeneratorPanel: React.FC<GeneratorPanelProps> = ({
  onRunGenerate,
  onRunAuditUploaded,
  isComputing,
  selectedAlgorithm,
  setSelectedAlgorithm,
  seed,
  setSeed,
  sampleCount,
  setSampleCount,
  t
}) => {
  const [mode, setMode] = useState<"generate" | "upload">("generate");
  const [lcgPreset, setLcgPreset] = useState<string>("numerical-recipes");
  const [lcgParams, setLcgParams] = useState<LCGParams>({
    a: 1664525,
    c: 1013904223,
    m: 4294967296
  });
  const [msDigits, setMsDigits] = useState<number>(8);
  const [sampleInput, setSampleInput] = useState<string>(String(sampleCount));
  const [seedInput, setSeedInput] = useState<string>(String(seed));
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const algorithmsList: PRNGAlgorithm[] = [
    "mt19937",
    "pcg32",
    "lcg",
    "randu",
    "xorshift",
    "ms",
    "bbs"
  ];

  const lcgErrorKey = selectedAlgorithm === "lcg" ? validateLcgParams(lcgParams) : null;
  const lcgErrorText =
    lcgErrorKey === "lcgErrorMultiplier"
      ? t.lcgErrorMultiplier
      : lcgErrorKey === "lcgErrorIncrement"
      ? t.lcgErrorIncrement
      : lcgErrorKey === "lcgErrorModulus"
      ? t.lcgErrorModulus
      : null;

  const commitSampleCount = (raw: string): number => {
    const parsed = Math.trunc(Number(raw));
    const clamped = Number.isFinite(parsed)
      ? Math.max(MIN_SAMPLES, Math.min(MAX_SAMPLES, parsed))
      : MIN_SAMPLES;
    setSampleCount(clamped);
    setSampleInput(String(clamped));
    return clamped;
  };

  const commitSeed = (raw: string): number => {
    const parsed = Math.trunc(Number(raw));
    const nextSeed = Number.isFinite(parsed) ? parsed : 42;
    setSeed(nextSeed);
    setSeedInput(String(nextSeed));
    return nextSeed;
  };

  const handleRandomSeed = (e: React.MouseEvent) => {
    e.preventDefault();
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    let next = array[0] % 10000000;
    if (selectedAlgorithm === "randu" && next % 2 === 0) {
      next += 1;
    }
    setSeed(next);
    setSeedInput(String(next));
  };

  const handlePresetChange = (presetKey: string) => {
    setLcgPreset(presetKey);
    if (LCG_PRESETS[presetKey]) {
      setLcgParams({ ...LCG_PRESETS[presetKey] });
    }
  };

  const handleTriggerRun = () => {
    if (lcgErrorText) return;
    const finalSeed = commitSeed(seedInput);
    const finalCount = commitSampleCount(sampleInput);
    onRunGenerate(
      selectedAlgorithm,
      finalSeed,
      finalCount,
      selectedAlgorithm === "lcg" ? lcgParams : undefined,
      selectedAlgorithm === "ms" ? msDigits : undefined
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    setUploadNotice(null);
    const inputEl = e.target;
    const file = inputEl.files?.[0];
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError(t.uploadTooLargeError);
      inputEl.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result;
      if (typeof text !== "string" || text.trim() === "") {
        setUploadError(t.uploadEmptyError);
        inputEl.value = "";
        return;
      }

      try {
        const Papa = (await import("papaparse")).default;
        Papa.parse<string[]>(text, {
          skipEmptyLines: true,
          complete: (results) => {
            try {
              const parsed = parseNumericRows(results.data);
              const notes: string[] = [];
              if (parsed.detectedColumn) {
                notes.push(
                  t.uploadNoticeColumn(
                    parsed.detectedColumn,
                    parsed.numbers.length.toLocaleString()
                  )
                );
              }
              if (parsed.skippedNegativeCount > 0) {
                notes.push(t.uploadNoticeSkippedNeg(parsed.skippedNegativeCount));
              }
              setUploadNotice(notes.length > 0 ? notes.join(" ") : null);
              onRunAuditUploaded(parsed.numbers, parsed.modulus, file.name);
            } catch (parseErr: unknown) {
              if (parseErr instanceof DatasetParseError) {
                if (parseErr.code === "empty") setUploadError(t.uploadEmptyError);
                else if (parseErr.code === "negativeValues") setUploadError(t.uploadNegativeError);
                else setUploadError(t.uploadMinError);
              } else {
                setUploadError(t.uploadEmptyError);
              }
            } finally {
              inputEl.value = "";
            }
          },
          error: (err: Error) => {
            setUploadError(`Error: ${err.message}`);
            inputEl.value = "";
          }
        });
      } catch {
        setUploadError(t.uploadEmptyError);
        inputEl.value = "";
      }
    };
    reader.onerror = () => {
      setUploadError(t.uploadEmptyError);
      inputEl.value = "";
    };
    reader.readAsText(file);
  };

  const currentMeta = t.algoMeta[selectedAlgorithm] || ALGORITHM_METADATA[selectedAlgorithm];

  const getAlgoShortName = (algo: PRNGAlgorithm) => t.algoMeta[algo]?.shortName || algo;
  const getAlgoRange = (algo: PRNGAlgorithm) => t.algoMeta[algo]?.range || "";
  const getAlgoCatShort = (algo: PRNGAlgorithm) => t.algoMeta[algo]?.shortCategory || "";

  const parsedSeedPreview = Math.trunc(Number(seedInput));
  const showRanduZeroWarning =
    selectedAlgorithm === "randu" && Number.isFinite(parsedSeedPreview) && parsedSeedPreview === 0;
  const showRanduEvenNote =
    selectedAlgorithm === "randu" &&
    Number.isFinite(parsedSeedPreview) &&
    parsedSeedPreview !== 0 &&
    parsedSeedPreview % 2 === 0;

  return (
    <div
      className="px-4 py-7 sm:px-10 sm:py-8 border-b transition-colors"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4 gap-2">
        <div>
          <h2 className="text-base font-semibold" style={{ color: "var(--ink)" }}>
            {t.configTitle}
          </h2>
          <p className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
            {t.configSubtitle}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Data source mode"
          className="flex gap-6 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "generate"}
            onClick={() => setMode("generate")}
            className="text-[13px] pb-2 border-b-[2px] transition-all cursor-pointer bg-transparent hover:opacity-80"
            style={{
              color: mode === "generate" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: mode === "generate" ? "var(--accent)" : "transparent",
              fontWeight: mode === "generate" ? 600 : 400
            }}
          >
            {t.tabBuiltin}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "upload"}
            onClick={() => setMode("upload")}
            className="text-[13px] pb-2 border-b-[2px] transition-all cursor-pointer bg-transparent hover:opacity-80"
            style={{
              color: mode === "upload" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: mode === "upload" ? "var(--accent)" : "transparent",
              fontWeight: mode === "upload" ? 600 : 400
            }}
          >
            {t.tabExternal}
          </button>
        </div>
      </div>

      {mode === "generate" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
          {/* Left Column: Algorithm Table & Detail (7 Columns) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex justify-between items-center text-xs" style={{ color: "var(--ink-soft)" }}>
              <span className="font-semibold">{t.algoLabel}</span>
              <span style={{ color: "var(--ink-faint)" }}>7 {t.algoCountSuffix}</span>
            </div>

            <div className="border rounded-md overflow-hidden" style={{ borderColor: "var(--line)" }}>
              {algorithmsList.map((algo, idx) => {
                const isSelected = selectedAlgorithm === algo;
                const isLast = idx === algorithmsList.length - 1;
                return (
                  <button
                    key={algo}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedAlgorithm(algo)}
                    className="w-full text-left grid grid-cols-[3px_1fr_auto] sm:grid-cols-[3px_1fr_120px_135px] items-center cursor-pointer transition-all hover:bg-[var(--bg-subtle)] active:bg-[var(--accent-tint)]"
                    style={{
                      padding: "10px 14px 10px 0",
                      borderBottom: isLast ? "none" : "1px solid var(--line)",
                      background: isSelected ? "var(--accent-tint)" : "transparent"
                    }}
                  >
                    <span
                      className="self-stretch"
                      style={{ background: isSelected ? "var(--accent)" : "transparent" }}
                    />
                    <span
                      className="text-[13px] pl-3.5 transition-all"
                      style={{
                        color: "var(--ink)",
                        fontWeight: isSelected ? 600 : 500
                      }}
                    >
                      {getAlgoShortName(algo)}
                    </span>
                    <span className="text-[12px] tnum text-right sm:text-left" style={{ color: "var(--ink-faint)" }}>
                      {getAlgoRange(algo)}
                    </span>
                    <span
                      className="text-[11.5px] text-right hidden sm:block"
                      style={{ color: "var(--ink-faint)" }}
                    >
                      {getAlgoCatShort(algo)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Algorithm Detail */}
            <div
              className="p-4 rounded-md border"
              style={{ borderColor: "var(--line)", background: "var(--bg-subtle)" }}
            >
              <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                <h4 className="text-[13.5px] font-semibold" style={{ color: "var(--ink)" }}>
                  {currentMeta.name}
                </h4>
                <span className="text-[11px]" style={{ color: "var(--ink-faint)" }}>
                  {currentMeta.category}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                {currentMeta.description}
              </p>
              <p className="text-xs mt-1.5 leading-relaxed font-medium" style={{ color: "var(--accent)" }}>
                {currentMeta.flawOrCharacteristic}
              </p>

              {/* Dynamic LCG Options */}
              {selectedAlgorithm === "lcg" && (
                <div className="mt-3 pt-3 border-t space-y-3" style={{ borderColor: "var(--line)" }}>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px]" style={{ color: "var(--ink-faint)" }}>
                      {t.lcgPresetLabel}
                    </span>
                    {Object.keys(LCG_PRESETS).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handlePresetChange(key)}
                        className="px-2 py-0.5 text-[11px] rounded border transition-all cursor-pointer hover:bg-[var(--bg)]"
                        style={{
                          borderColor: lcgPreset === key ? "var(--accent)" : "var(--line-strong)",
                          background: lcgPreset === key ? "var(--accent-tint)" : "transparent",
                          color: lcgPreset === key ? "var(--accent)" : "var(--ink-soft)",
                          fontWeight: lcgPreset === key ? 600 : 400
                        }}
                      >
                        {key}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--ink-faint)" }}>
                        {t.lcgMultiplier}
                      </label>
                      <input
                        type="number"
                        step={1}
                        min={1}
                        value={lcgParams.a}
                        onChange={(e) => {
                          setLcgPreset("custom");
                          setLcgParams({ ...lcgParams, a: Number(e.target.value) });
                        }}
                        className="w-full border rounded px-2.5 py-1 text-xs tnum"
                        style={{
                          background: "var(--bg)",
                          borderColor: "var(--line-strong)",
                          color: "var(--ink)"
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--ink-faint)" }}>
                        {t.lcgIncrement}
                      </label>
                      <input
                        type="number"
                        step={1}
                        min={0}
                        value={lcgParams.c}
                        onChange={(e) => {
                          setLcgPreset("custom");
                          setLcgParams({ ...lcgParams, c: Number(e.target.value) });
                        }}
                        className="w-full border rounded px-2.5 py-1 text-xs tnum"
                        style={{
                          background: "var(--bg)",
                          borderColor: "var(--line-strong)",
                          color: "var(--ink)"
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--ink-faint)" }}>
                        {t.lcgModulus}
                      </label>
                      <input
                        type="number"
                        step={1}
                        min={2}
                        value={lcgParams.m}
                        onChange={(e) => {
                          setLcgPreset("custom");
                          setLcgParams({ ...lcgParams, m: Number(e.target.value) });
                        }}
                        className="w-full border rounded px-2.5 py-1 text-xs tnum"
                        style={{
                          background: "var(--bg)",
                          borderColor: "var(--line-strong)",
                          color: "var(--ink)"
                        }}
                      />
                    </div>
                  </div>

                  {lcgErrorText && (
                    <div
                      className="text-xs px-2.5 py-1.5 rounded"
                      style={{ background: "var(--fail-tint)", color: "var(--fail)" }}
                    >
                      {lcgErrorText}
                    </div>
                  )}
                </div>
              )}

              {/* Dynamic Middle-Square Options */}
              {selectedAlgorithm === "ms" && (
                <div
                  className="mt-3 pt-3 border-t flex flex-wrap items-center gap-2"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span className="text-[11px]" style={{ color: "var(--ink-faint)" }}>
                    {t.msDigitsLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[4, 6, 8, 10].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setMsDigits(d)}
                        className="px-2.5 py-0.5 text-[11px] rounded border transition-all cursor-pointer"
                        style={{
                          borderColor: msDigits === d ? "var(--accent)" : "var(--line-strong)",
                          background: msDigits === d ? "var(--accent-tint)" : "transparent",
                          color: msDigits === d ? "var(--accent)" : "var(--ink-soft)",
                          fontWeight: msDigits === d ? 600 : 400
                        }}
                      >
                        {t.msDigitsUnit(d)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Parameters & Execution (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Seed Configuration */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label
                    htmlFor="prng-seed-input"
                    className="text-xs font-semibold"
                    style={{ color: "var(--ink-soft)" }}
                  >
                    {t.paramSeedLabel}
                  </label>
                  <button
                    type="button"
                    onClick={handleRandomSeed}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11.5px] font-medium rounded border transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95 active:font-bold hover:underline"
                    style={{
                      borderColor: "var(--line-strong)",
                      color: "var(--accent)",
                      background: "transparent"
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <polyline points="16 3 21 3 21 8" />
                      <line x1="4" y1="20" x2="21" y2="3" />
                      <polyline points="21 16 21 21 16 21" />
                      <line x1="15" y1="15" x2="21" y2="21" />
                      <line x1="4" y1="4" x2="9" y2="9" />
                    </svg>
                    <span>{t.paramSeedRandomize}</span>
                  </button>
                </div>
                <input
                  id="prng-seed-input"
                  type="number"
                  step={1}
                  value={seedInput}
                  onChange={(e) => setSeedInput(e.target.value)}
                  onBlur={() => commitSeed(seedInput)}
                  className="w-full border rounded-md px-3.5 py-2.5 text-sm tnum font-mono transition-colors"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--line-strong)",
                    color: "var(--ink)"
                  }}
                />
                {showRanduZeroWarning && (
                  <p
                    className="text-[11.5px] mt-1.5 px-2.5 py-1.5 rounded"
                    style={{ background: "var(--fail-tint)", color: "var(--fail)" }}
                  >
                    {t.randuZeroSeedNote}
                  </p>
                )}
                {showRanduEvenNote && (
                  <p
                    className="text-[11.5px] mt-1.5 px-2.5 py-1.5 rounded"
                    style={{ background: "var(--accent-tint)", color: "var(--accent)" }}
                  >
                    {t.randuEvenSeedNote}
                  </p>
                )}
              </div>

              {/* Sample Size Configuration */}
              <div>
                <label
                  htmlFor="prng-sample-input"
                  className="block text-xs font-semibold mb-1.5"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {t.paramSampleLabel}
                </label>
                <input
                  id="prng-sample-input"
                  type="number"
                  step={1}
                  value={sampleInput}
                  min={MIN_SAMPLES}
                  max={MAX_SAMPLES}
                  onChange={(e) => setSampleInput(e.target.value)}
                  onBlur={() => commitSampleCount(sampleInput)}
                  className="w-full border rounded-md px-3.5 py-2.5 text-sm tnum font-mono transition-colors"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--line-strong)",
                    color: "var(--ink)"
                  }}
                />
                <p className="text-[11px] mt-1" style={{ color: "var(--ink-faint)" }}>
                  {t.paramSampleHint}
                </p>

                {/* Tactile Segmented Control Pills */}
                <div className="flex gap-2 mt-2.5">
                  {[1000, 10000, 50000, 100000].map((cnt) => {
                    const label = `${cnt / 1000}k`;
                    const isActive = Number(sampleInput) === cnt;
                    return (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => {
                          setSampleCount(cnt);
                          setSampleInput(String(cnt));
                        }}
                        className={`flex-1 py-1 px-2 text-xs rounded border transition-all cursor-pointer text-center ${
                          isActive ? "font-bold shadow-xs" : "hover:bg-[var(--bg-subtle)]"
                        }`}
                        style={{
                          borderColor: isActive ? "var(--accent)" : "var(--line-strong)",
                          background: isActive ? "var(--accent-tint)" : "transparent",
                          color: isActive ? "var(--accent)" : "var(--ink-soft)"
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Run Trigger Button */}
            <button
              type="button"
              onClick={handleTriggerRun}
              disabled={isComputing || Boolean(lcgErrorText)}
              className="w-full text-white font-semibold py-3.5 px-5 rounded-md text-sm cursor-pointer transition-all hover:opacity-90 active:scale-[0.99] disabled:opacity-50 shadow-sm"
              style={{ background: "var(--accent)" }}
            >
              {isComputing ? t.btnRunning : t.btnRunAudit}
            </button>
          </div>
        </div>
      ) : (
        /* Upload External Dataset Mode */
        <div className="py-8 space-y-4">
          <div
            className="border-2 border-dashed rounded-md p-8 sm:p-10 text-center transition-colors"
            style={{ borderColor: "var(--line-strong)", background: "var(--bg-subtle)" }}
          >
            <input
              type="file"
              accept=".csv,.txt"
              onChange={handleFileUpload}
              className="hidden"
              id="external-data-input"
            />
            <label htmlFor="external-data-input" className="cursor-pointer inline-block">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 border transition-transform hover:scale-105"
                style={{
                  background: "var(--accent-tint)",
                  borderColor: "var(--accent)",
                  color: "var(--accent)"
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <span className="text-sm font-semibold block" style={{ color: "var(--ink)" }}>
                {t.uploadTitle}
              </span>
              <span className="text-xs mt-1 block max-w-lg mx-auto" style={{ color: "var(--ink-faint)" }}>
                {t.uploadSubtitle}
              </span>
            </label>
          </div>

          {uploadNotice && (
            <div
              className="p-3 rounded-md text-xs"
              style={{ background: "var(--accent-tint)", color: "var(--accent)" }}
            >
              {uploadNotice}
            </div>
          )}

          {uploadError && (
            <div
              className="p-3 rounded-md text-xs"
              style={{ background: "var(--fail-tint)", color: "var(--fail)" }}
            >
              {uploadError}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
