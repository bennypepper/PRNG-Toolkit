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
        setUploadError("File kosong atau tidak terbaca.");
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
            setUploadError("Dataset harus memiliki minimal 100 angka untuk uji statistik.");
            return;
          }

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
      case "mt19937": return "2¹⁹⁹³⁷ − 1";
      case "pcg32": return "2⁶⁴";
      case "lcg": return "hingga m";
      case "randu": return "2²⁹";
      case "xorshift": return "2³² − 1";
      case "ms": return "variabel, sangat pendek";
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
    <div className="px-6 py-8 sm:px-8 border-b" style={{ borderColor: "var(--line)" }}>
      <h2 className="text-base font-semibold mb-1" style={{ color: "var(--ink)" }}>
        Konfigurasi generator
      </h2>
      <p className="text-[12.5px] mb-5" style={{ color: "var(--ink-faint)" }}>
        Pilih algoritma, atur seed, lalu jalankan audit ulang.
      </p>

      {/* Subtabs */}
      <div className="flex gap-6 border-b mb-5" style={{ borderColor: "var(--line)" }}>
        <button
          onClick={() => setMode("generate")}
          className="text-[13.5px] pb-2.5 border-b-[1.5px] transition-colors cursor-pointer bg-transparent"
          style={{
            color: mode === "generate" ? "var(--ink)" : "var(--ink-soft)",
            borderBottomColor: mode === "generate" ? "var(--accent)" : "transparent",
            fontWeight: mode === "generate" ? 500 : 400
          }}
        >
          Generator bawaan
        </button>
        <button
          onClick={() => setMode("upload")}
          className="text-[13.5px] pb-2.5 border-b-[1.5px] transition-colors cursor-pointer bg-transparent"
          style={{
            color: mode === "upload" ? "var(--ink)" : "var(--ink-soft)",
            borderBottomColor: mode === "upload" ? "var(--accent)" : "transparent",
            fontWeight: mode === "upload" ? 500 : 400
          }}
        >
          Unggah dataset eksternal
        </button>
        <div className="ml-auto text-xs self-center" style={{ color: "var(--ink-faint)" }}>
          {mode === "generate" ? "7 algoritma tersedia" : "Format CSV / TXT"}
        </div>
      </div>

      {mode === "generate" ? (
        <div>
          <div className="text-[13px] mb-2.5" style={{ color: "var(--ink-soft)" }}>
            Algoritma PRNG
          </div>

          {/* Algorithm List */}
          <div className="border rounded-md overflow-hidden" style={{ borderColor: "var(--line)" }}>
            {algorithmsList.map((algo) => {
              const isSelected = selectedAlgorithm === algo;
              return (
                <div
                  key={algo}
                  onClick={() => setSelectedAlgorithm(algo)}
                  className="algo-row grid items-center cursor-pointer transition-colors"
                  style={{
                    gridTemplateColumns: "3px 1fr 150px 160px",
                    padding: "12px 18px 12px 0",
                    borderBottom: "1px solid var(--line)",
                    background: isSelected ? "var(--accent-tint)" : "transparent"
                  }}
                >
                  <div
                    className="self-stretch"
                    style={{ background: isSelected ? "var(--accent)" : "transparent" }}
                  />
                  <div className="text-[13.5px] font-medium pl-4" style={{ color: "var(--ink)" }}>
                    {getAlgoShortName(algo)}
                  </div>
                  <div className="text-[12.5px] tnum" style={{ color: "var(--ink-faint)" }}>
                    {getAlgoRange(algo)}
                  </div>
                  <div className="text-xs text-right" style={{ color: "var(--ink-faint)" }}>
                    {getAlgoCatShort(algo)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Algorithm Detail */}
          <div className="py-4 px-1 border-b" style={{ borderColor: "var(--line)" }}>
            <h4 className="text-[14.5px] font-semibold mb-1.5" style={{ color: "var(--ink)" }}>
              {currentMeta.name}
            </h4>
            <p className="text-[13px] leading-relaxed mb-1.5 max-w-2xl" style={{ color: "var(--ink-soft)" }}>
              {currentMeta.description} Karakteristik kunci: {currentMeta.flawOrCharacteristic}
            </p>
            <span className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
              Kategori: {currentMeta.category}
            </span>

            {/* Dynamic Options for LCG */}
            {selectedAlgorithm === "lcg" && (
              <div className="mt-4 pt-3 border-t" style={{ borderColor: "var(--line)" }}>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-medium" style={{ color: "var(--ink-soft)" }}>
                    Preset Parameter:
                  </span>
                  {Object.keys(LCG_PRESETS).map((key) => (
                    <button
                      key={key}
                      onClick={() => handlePresetChange(key)}
                      className="px-2 py-0.5 text-xs rounded border transition-colors cursor-pointer"
                      style={{
                        borderColor: lcgPreset === key ? "var(--accent)" : "var(--line-strong)",
                        background: lcgPreset === key ? "var(--accent-tint)" : "transparent",
                        color: lcgPreset === key ? "var(--accent)" : "var(--ink-soft)"
                      }}
                    >
                      {key}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: "var(--ink-faint)" }}>
                      Multiplier (a)
                    </label>
                    <input
                      type="number"
                      value={lcgParams.a}
                      onChange={(e) => {
                        setLcgPreset("custom");
                        setLcgParams({ ...lcgParams, a: Number(e.target.value) });
                      }}
                      className="w-full border rounded-md px-3 py-1.5 text-xs tnum"
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--line-strong)",
                        color: "var(--ink)"
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: "var(--ink-faint)" }}>
                      Increment (c)
                    </label>
                    <input
                      type="number"
                      value={lcgParams.c}
                      onChange={(e) => {
                        setLcgPreset("custom");
                        setLcgParams({ ...lcgParams, c: Number(e.target.value) });
                      }}
                      className="w-full border rounded-md px-3 py-1.5 text-xs tnum"
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--line-strong)",
                        color: "var(--ink)"
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: "var(--ink-faint)" }}>
                      Modulus (m)
                    </label>
                    <input
                      type="number"
                      value={lcgParams.m}
                      onChange={(e) => {
                        setLcgPreset("custom");
                        setLcgParams({ ...lcgParams, m: Number(e.target.value) });
                      }}
                      className="w-full border rounded-md px-3 py-1.5 text-xs tnum"
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--line-strong)",
                        color: "var(--ink)"
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Dynamic Options for Middle-Square */}
            {selectedAlgorithm === "ms" && (
              <div className="mt-4 pt-3 border-t" style={{ borderColor: "var(--line)" }}>
                <span className="text-xs font-medium block mb-2" style={{ color: "var(--ink-soft)" }}>
                  Panjang Digit Tengah:
                </span>
                <div className="flex gap-2">
                  {[4, 6, 8, 10].map((d) => (
                    <button
                      key={d}
                      onClick={() => setMsDigits(d)}
                      className="px-3 py-1 text-xs rounded border transition-colors cursor-pointer"
                      style={{
                        borderColor: msDigits === d ? "var(--accent)" : "var(--line-strong)",
                        background: msDigits === d ? "var(--accent-tint)" : "transparent",
                        color: msDigits === d ? "var(--accent)" : "var(--ink-soft)"
                      }}
                    >
                      {d} Digit
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Param Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 my-5">
            <div>
              <div className="flex justify-between items-center text-[12.5px] mb-2" style={{ color: "var(--ink-soft)" }}>
                <span>Nilai seed (awal)</span>
                <button
                  onClick={handleRandomSeed}
                  className="bg-transparent border-none p-0 cursor-pointer text-xs"
                  style={{ color: "var(--accent)" }}
                >
                  Acak seed baru
                </button>
              </div>
              <input
                type="number"
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
                className="w-full border rounded-md px-3.5 py-2.5 text-sm tnum"
                style={{
                  background: "var(--bg)",
                  borderColor: "var(--line-strong)",
                  color: "var(--ink)"
                }}
              />
            </div>

            <div>
              <div className="flex justify-between items-center text-[12.5px] mb-2" style={{ color: "var(--ink-soft)" }}>
                <span>Jumlah sampel bilangan</span>
              </div>
              <input
                type="number"
                value={sampleCount}
                min={100}
                max={200000}
                onChange={(e) => setSampleCount(Math.max(100, Number(e.target.value)))}
                className="w-full border rounded-md px-3.5 py-2.5 text-sm tnum"
                style={{
                  background: "var(--bg)",
                  borderColor: "var(--line-strong)",
                  color: "var(--ink)"
                }}
              />
              <div className="flex gap-5 mt-2.5">
                {[1000, 10000, 50000, 100000].map((cnt) => {
                  const label = cnt >= 1000 ? `${cnt / 1000}k` : `${cnt}`;
                  const isActive = sampleCount === cnt;
                  return (
                    <button
                      key={cnt}
                      onClick={() => setSampleCount(cnt)}
                      className="text-[12.5px] pb-1 border-b-[1.5px] cursor-pointer bg-transparent transition-colors"
                      style={{
                        color: isActive ? "var(--ink)" : "var(--ink-faint)",
                        borderBottomColor: isActive ? "var(--accent)" : "transparent",
                        fontWeight: isActive ? 500 : 400
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Run Button */}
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
            className="w-full text-white font-semibold py-3.5 px-4 rounded-md text-sm cursor-pointer transition-opacity disabled:opacity-50"
            style={{ background: "var(--accent)" }}
          >
            {isComputing
              ? "Menjalankan komputasi worker..."
              : "Jalankan generasi & audit statistik"}
          </button>
        </div>
      ) : (
        /* Upload Mode */
        <div className="py-6 space-y-4">
          <div
            className="border-2 border-dashed rounded-md p-8 text-center"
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
                className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ background: "var(--accent-tint)", color: "var(--accent)" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <span className="text-sm font-medium block" style={{ color: "var(--ink)" }}>
                Pilih Berkas CSV atau TXT
              </span>
              <span className="text-xs mt-1 block" style={{ color: "var(--ink-faint)" }}>
                Satu angka per baris atau nilai dipisah koma (minimal 100 sampel)
              </span>
            </label>
          </div>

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
