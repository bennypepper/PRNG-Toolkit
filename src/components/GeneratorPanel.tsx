"use client";

import React, { useState } from "react";
import {
  PRNGAlgorithm,
  LCGParams,
  LCG_PRESETS,
  ALGORITHM_METADATA
} from "../lib/prng/algorithms";
import { Translations } from "../lib/i18n/translations";
import Papa from "papaparse";

interface GeneratorPanelProps {
  onRunGenerate: (
    algorithm: PRNGAlgorithm,
    seed: number,
    count: number,
    lcgParams?: LCGParams,
    msDigits?: number
  ) => void;
  onRunAuditUploaded: (numbers: number[], modulus: number) => void;
  isComputing: boolean;
  selectedAlgorithm: PRNGAlgorithm;
  setSelectedAlgorithm: (algo: PRNGAlgorithm) => void;
  seed: number;
  setSeed: (s: number) => void;
  sampleCount: number;
  setSampleCount: (c: number) => void;
  t: Translations;
}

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
  const [uploadError, setUploadError] = useState<string | null>(null);

  const algorithmsList: PRNGAlgorithm[] = [
    "mt19937",
    "pcg32",
    "lcg",
    "randu",
    "xorshift",
    "ms",
    "bbs"
  ];

  const handleRandomSeed = (e: React.MouseEvent) => {
    e.preventDefault();
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    setSeed(array[0] % 10000000);
  };

  const handlePresetChange = (presetKey: string) => {
    setLcgPreset(presetKey);
    if (LCG_PRESETS[presetKey]) {
      setLcgParams({ ...LCG_PRESETS[presetKey] });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) {
        setUploadError(t.uploadEmptyError);
        return;
      }

      Papa.parse<string[]>(text, {
        complete: (results) => {
          const numbers: number[] = [];
          for (const row of results.data) {
            for (const cell of row) {
              const cleaned = cell.trim();
              if (cleaned !== "" && !isNaN(Number(cleaned))) {
                numbers.push(Number(cleaned));
              }
            }
          }

          if (numbers.length < 100) {
            setUploadError(t.uploadMinError);
            return;
          }

          const maxVal = Math.max(...numbers.slice(0, 1000));
          const modulus = maxVal <= 1 ? 1 : Math.pow(2, Math.ceil(Math.log2(maxVal + 1)));
          onRunAuditUploaded(numbers, modulus);
        },
        error: (err: any) => {
          setUploadError(`Error: ${err.message}`);
        }
      });
    };
    reader.readAsText(file);
  };

  const currentMeta = ALGORITHM_METADATA[selectedAlgorithm];

  const getAlgoShortName = (algo: PRNGAlgorithm) => {
    switch (algo) {
      case "mt19937": return "Mersenne Twister";
      case "pcg32": return "PCG32";
      case "lcg": return "Linear Congruential";
      case "randu": return "RANDU";
      case "xorshift": return "Xorshift";
      case "ms": return "Middle-Square";
      case "bbs": return "Blum Blum Shub";
    }
  };

  const getAlgoRange = (algo: PRNGAlgorithm) => {
    switch (algo) {
      case "mt19937": return "2¹⁹⁹³⁷ - 1";
      case "pcg32": return "2⁶⁴";
      case "lcg": return "hingga m";
      case "randu": return "2²⁹";
      case "xorshift": return "2³² - 1";
      case "ms": return "variabel";
      case "bbs": return "λ(λ(M))";
    }
  };

  const getAlgoCatShort = (algo: PRNGAlgorithm) => {
    switch (algo) {
      case "mt19937": return "Modern high-period";
      case "pcg32": return "Modern";
      case "lcg": return "Klasik";
      case "randu": return "Cacat (historis)";
      case "xorshift": return "Modern, cepat";
      case "ms": return "Historis";
      case "bbs": return "Kriptografis";
    }
  };

  return (
    <div className="px-6 py-8 sm:px-10 border-b transition-colors" style={{ borderColor: "var(--line)" }}>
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
        <div className="flex gap-6 border-b" style={{ borderColor: "var(--line)" }}>
          <button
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
              {algorithmsList.map((algo) => {
                const isSelected = selectedAlgorithm === algo;
                return (
                  <div
                    key={algo}
                    onClick={() => setSelectedAlgorithm(algo)}
                    className="algo-row grid items-center cursor-pointer transition-all hover:bg-[var(--bg-subtle)] active:bg-[var(--accent-tint)]"
                    style={{
                      gridTemplateColumns: "3px 1fr 130px 140px",
                      padding: "10px 16px 10px 0",
                      borderBottom: "1px solid var(--line)",
                      background: isSelected ? "var(--accent-tint)" : "transparent"
                    }}
                  >
                    <div
                      className="self-stretch"
                      style={{ background: isSelected ? "var(--accent)" : "transparent" }}
                    />
                    <div
                      className="text-[13px] pl-3.5 transition-all"
                      style={{
                        color: "var(--ink)",
                        fontWeight: isSelected ? 600 : 500
                      }}
                    >
                      {getAlgoShortName(algo)}
                    </div>
                    <div className="text-[12px] tnum" style={{ color: "var(--ink-faint)" }}>
                      {getAlgoRange(algo)}
                    </div>
                    <div className="text-[11.5px] text-right" style={{ color: "var(--ink-faint)" }}>
                      {getAlgoCatShort(algo)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Algorithm Detail */}
            <div className="p-4 rounded-md border" style={{ borderColor: "var(--line)", background: "var(--bg-subtle)" }}>
              <div className="flex justify-between items-baseline mb-1">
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

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--ink-faint)" }}>Multiplier (a)</label>
                      <input
                        type="number"
                        value={lcgParams.a}
                        onChange={(e) => {
                          setLcgPreset("custom");
                          setLcgParams({ ...lcgParams, a: Number(e.target.value) });
                        }}
                        className="w-full border rounded px-2.5 py-1 text-xs tnum"
                        style={{ background: "var(--bg)", borderColor: "var(--line-strong)", color: "var(--ink)" }}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--ink-faint)" }}>Increment (c)</label>
                      <input
                        type="number"
                        value={lcgParams.c}
                        onChange={(e) => {
                          setLcgPreset("custom");
                          setLcgParams({ ...lcgParams, c: Number(e.target.value) });
                        }}
                        className="w-full border rounded px-2.5 py-1 text-xs tnum"
                        style={{ background: "var(--bg)", borderColor: "var(--line-strong)", color: "var(--ink)" }}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] mb-1" style={{ color: "var(--ink-faint)" }}>Modulus (m)</label>
                      <input
                        type="number"
                        value={lcgParams.m}
                        onChange={(e) => {
                          setLcgPreset("custom");
                          setLcgParams({ ...lcgParams, m: Number(e.target.value) });
                        }}
                        className="w-full border rounded px-2.5 py-1 text-xs tnum"
                        style={{ background: "var(--bg)", borderColor: "var(--line-strong)", color: "var(--ink)" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Dynamic Middle-Square Options */}
              {selectedAlgorithm === "ms" && (
                <div className="mt-3 pt-3 border-t flex items-center gap-2" style={{ borderColor: "var(--line)" }}>
                  <span className="text-[11px]" style={{ color: "var(--ink-faint)" }}>
                    {t.msDigitsLabel}
                  </span>
                  <div className="flex gap-1.5">
                    {[4, 6, 8, 10].map((d) => (
                      <button
                        key={d}
                        onClick={() => setMsDigits(d)}
                        className="px-2.5 py-0.5 text-[11px] rounded border transition-all cursor-pointer"
                        style={{
                          borderColor: msDigits === d ? "var(--accent)" : "var(--line-strong)",
                          background: msDigits === d ? "var(--accent-tint)" : "transparent",
                          color: msDigits === d ? "var(--accent)" : "var(--ink-soft)",
                          fontWeight: msDigits === d ? 600 : 400
                        }}
                      >
                        {d} Digit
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
                  <label className="text-xs font-semibold" style={{ color: "var(--ink-soft)" }}>
                    {t.paramSeedLabel}
                  </label>
                  {/* Highly tactile Randomize Seed Button with underline & icon */}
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
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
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
                  type="number"
                  value={seed}
                  onChange={(e) => setSeed(Number(e.target.value))}
                  className="w-full border rounded-md px-3.5 py-2.5 text-sm tnum font-mono transition-colors"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--line-strong)",
                    color: "var(--ink)"
                  }}
                />
              </div>

              {/* Sample Size Configuration */}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--ink-soft)" }}>
                  {t.paramSampleLabel}
                </label>
                <input
                  type="number"
                  value={sampleCount}
                  min={100}
                  max={200000}
                  onChange={(e) => setSampleCount(Math.max(100, Number(e.target.value)))}
                  className="w-full border rounded-md px-3.5 py-2.5 text-sm tnum font-mono transition-colors"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--line-strong)",
                    color: "var(--ink)"
                  }}
                />

                {/* Tactile Segmented Control Pills */}
                <div className="flex gap-2 mt-2.5">
                  {[1000, 10000, 50000, 100000].map((cnt) => {
                    const label = cnt >= 1000 ? `${cnt / 1000}k` : `${cnt}`;
                    const isActive = sampleCount === cnt;
                    return (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setSampleCount(cnt)}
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
              onClick={() =>
                onRunGenerate(
                  selectedAlgorithm,
                  seed,
                  sampleCount,
                  selectedAlgorithm === "lcg" ? lcgParams : undefined,
                  selectedAlgorithm === "ms" ? msDigits : undefined
                )
              }
              disabled={isComputing}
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
            className="border-2 border-dashed rounded-md p-10 text-center transition-colors"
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
                style={{ background: "var(--accent-tint)", borderColor: "var(--accent)", color: "var(--accent)" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <span className="text-sm font-semibold block" style={{ color: "var(--ink)" }}>
                {t.uploadTitle}
              </span>
              <span className="text-xs mt-1 block" style={{ color: "var(--ink-faint)" }}>
                {t.uploadSubtitle}
              </span>
            </label>
          </div>

          {uploadError && (
            <div className="p-3 rounded-md text-xs" style={{ background: "var(--fail-tint)", color: "var(--fail)" }}>
              {uploadError}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
