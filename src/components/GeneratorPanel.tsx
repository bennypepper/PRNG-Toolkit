"use client";

import React, { useState } from "react";
import {
  PRNGAlgorithm,
  LCGParams,
  LCG_PRESETS,
  ALGORITHM_METADATA
} from "../lib/prng/algorithms";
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
  setSampleCount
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

  const handleRandomSeed = () => {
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
        setUploadError("File kosong atau tidak terbaca.");
        return;
      }

      // Parse with PapaParse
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
            setUploadError("Dataset harus memiliki minimal 100 angka untuk uji statistik.");
            return;
          }

          // Estimate modulus
          const maxVal = Math.max(...numbers.slice(0, 1000));
          const modulus = maxVal <= 1 ? 1 : Math.pow(2, Math.ceil(Math.log2(maxVal + 1)));
          onRunAuditUploaded(numbers, modulus);
        },
        error: (err: any) => {
          setUploadError(`Gagal membaca file: ${err.message}`);
        }
      });
    };
    reader.readAsText(file);
  };

  const currentMeta = ALGORITHM_METADATA[selectedAlgorithm];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg">
      {/* Mode Switcher */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode("generate")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === "generate"
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Generator Bawaan
          </button>
          <button
            onClick={() => setMode("upload")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === "upload"
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Unggah Dataset Eksternal
          </button>
        </div>
        <span className="text-xs text-slate-400 hidden sm:inline-block">
          {mode === "generate" ? "7 Algoritma Tersedia" : "Format: CSV / TXT"}
        </span>
      </div>

      {mode === "generate" ? (
        <div className="space-y-4">
          {/* Algorithm Grid */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Pilih Algoritma PRNG
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
              {algorithmsList.map((algo) => {
                const isSelected = selectedAlgorithm === algo;
                const meta = ALGORITHM_METADATA[algo];
                return (
                  <button
                    key={algo}
                    onClick={() => setSelectedAlgorithm(algo)}
                    className={`flex flex-col items-start p-2.5 rounded-lg border text-left transition-all ${
                      isSelected
                        ? "border-blue-500 bg-blue-600/15 text-white shadow-sm"
                        : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    }`}
                  >
                    <span className="font-semibold text-xs text-white truncate w-full">
                      {meta.name.split(" ")[0]}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1 truncate w-full">
                      {meta.period}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Algorithm Description Banner */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="font-semibold text-slate-200 text-sm">
                {currentMeta.name}
              </span>
              <span className="text-[11px] font-mono text-blue-400">
                Kategori: {currentMeta.category}
              </span>
            </div>
            <p className="mt-1 text-slate-400">{currentMeta.description}</p>
            <p className="mt-1 text-[11px] text-slate-400">
              <strong className="text-amber-400">Karakteristik Kunci:</strong>{" "}
              {currentMeta.flawOrCharacteristic}
            </p>
          </div>

          {/* Dynamic Options for LCG */}
          {selectedAlgorithm === "lcg" && (
            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-300">
                  Preset Parameter LCG
                </span>
                <div className="flex flex-wrap gap-1">
                  {Object.keys(LCG_PRESETS).map((key) => (
                    <button
                      key={key}
                      onClick={() => handlePresetChange(key)}
                      className={`rounded px-2 py-0.5 text-[11px] border font-mono transition-colors ${
                        lcgPreset === key
                          ? "border-blue-500 bg-blue-500/20 text-blue-300"
                          : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] text-slate-400 font-mono mb-1">
                    Multiplier (a)
                  </label>
                  <input
                    type="number"
                    value={lcgParams.a}
                    onChange={(e) => {
                      setLcgPreset("custom");
                      setLcgParams({ ...lcgParams, a: Number(e.target.value) });
                    }}
                    className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 font-mono mb-1">
                    Increment (c)
                  </label>
                  <input
                    type="number"
                    value={lcgParams.c}
                    onChange={(e) => {
                      setLcgPreset("custom");
                      setLcgParams({ ...lcgParams, c: Number(e.target.value) });
                    }}
                    className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 font-mono mb-1">
                    Modulus (m)
                  </label>
                  <input
                    type="number"
                    value={lcgParams.m}
                    onChange={(e) => {
                      setLcgPreset("custom");
                      setLcgParams({ ...lcgParams, m: Number(e.target.value) });
                    }}
                    className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Dynamic Options for Middle-Square */}
          {selectedAlgorithm === "ms" && (
            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <label className="block text-xs font-medium text-slate-300 mb-2">
                Panjang Digit Ekstraksi (Middle-Square)
              </label>
              <div className="flex space-x-2">
                {[4, 6, 8, 10].map((d) => (
                  <button
                    key={d}
                    onClick={() => setMsDigits(d)}
                    className={`rounded px-3 py-1 text-xs font-mono border transition-colors ${
                      msDigits === d
                        ? "border-blue-500 bg-blue-500/20 text-blue-300"
                        : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {d} Digit
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Seed & Sample Count Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slate-300">
                  Nilai Seed (Awal)
                </label>
                <button
                  onClick={handleRandomSeed}
                  className="text-[11px] text-blue-400 hover:text-blue-300 underline underline-offset-2"
                >
                  Acak Seed Baru
                </button>
              </div>
              <input
                type="number"
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slate-300">
                  Jumlah Sampel Bilangan
                </label>
                <div className="flex space-x-1">
                  {[1000, 10000, 50000, 100000].map((count) => (
                    <button
                      key={count}
                      onClick={() => setSampleCount(count)}
                      className={`rounded px-1.5 py-0.5 text-[10px] font-mono border transition-colors ${
                        sampleCount === count
                          ? "border-blue-500 bg-blue-500/20 text-blue-300"
                          : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {count >= 1000 ? `${count / 1000}k` : count}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="number"
                value={sampleCount}
                min={100}
                max={200000}
                onChange={(e) => setSampleCount(Math.max(100, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Run Action */}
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
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-500 disabled:opacity-50 transition-colors"
          >
            {isComputing
              ? "Menjalankan Komputasi Web Worker..."
              : "Jalankan Generasi & Audit Statistik"}
          </button>
        </div>
      ) : (
        /* Upload External Data Mode */
        <div className="space-y-4 py-2">
          <div className="rounded-lg border-2 border-dashed border-slate-700 bg-slate-950/40 p-6 text-center">
            <input
              type="file"
              accept=".csv,.txt"
              onChange={handleFileUpload}
              className="hidden"
              id="external-data-input"
            />
            <label
              htmlFor="external-data-input"
              className="cursor-pointer inline-flex flex-col items-center justify-center"
            >
              <div className="rounded-full bg-blue-600/20 p-3 border border-blue-500/30 text-blue-400 mb-2 font-mono text-sm">
                UPLOAD
              </div>
              <span className="text-sm font-medium text-slate-200">
                Pilih File CSV atau TXT
              </span>
              <span className="mt-1 text-xs text-slate-400">
                Format angka satu kolom atau nilai dipisah koma (minimal 100 nilai)
              </span>
            </label>
          </div>

          {uploadError && (
            <div className="rounded-lg border border-rose-500/40 bg-rose-950/20 p-3 text-xs text-rose-400">
              {uploadError}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
