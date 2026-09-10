"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  PRNGAlgorithm,
  ALGORITHM_METADATA,
  createGenerator
} from "../lib/prng/algorithms";
import {
  runCompleteStatisticalAudit,
  StatisticalAuditSummary
} from "../lib/stats/tests";

export const SideBySideDuel: React.FC = () => {
  const [algoA, setAlgoA] = useState<PRNGAlgorithm>("randu");
  const [algoB, setAlgoB] = useState<PRNGAlgorithm>("pcg32");
  const [seed, setSeed] = useState<number>(42);
  const [count, setCount] = useState<number>(10000);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const [dataA, setDataA] = useState<{
    numbers: number[];
    audit: StatisticalAuditSummary;
  } | null>(null);

  const [dataB, setDataB] = useState<{
    numbers: number[];
    audit: StatisticalAuditSummary;
  } | null>(null);

  const canvasRefA = useRef<HTMLCanvasElement | null>(null);
  const canvasRefB = useRef<HTMLCanvasElement | null>(null);

  const runDuel = () => {
    setIsRunning(true);

    setTimeout(() => {
      try {
        const metaA = ALGORITHM_METADATA[algoA];
        const metaB = ALGORITHM_METADATA[algoB];

        // Run A
        const t0A = performance.now();
        const genA = createGenerator(algoA, seed);
        const numsA: number[] = new Array(count);
        for (let i = 0; i < count; i++) {
          numsA[i] = Number(genA.next().value) || 0;
        }
        const auditA = runCompleteStatisticalAudit(
          numsA,
          metaA.defaultModulus,
          performance.now() - t0A
        );
        auditA.durationMs = Number((performance.now() - t0A).toFixed(2));

        // Run B
        const t0B = performance.now();
        const genB = createGenerator(algoB, seed);
        const numsB: number[] = new Array(count);
        for (let i = 0; i < count; i++) {
          numsB[i] = Number(genB.next().value) || 0;
        }
        const auditB = runCompleteStatisticalAudit(
          numsB,
          metaB.defaultModulus,
          performance.now() - t0B
        );
        auditB.durationMs = Number((performance.now() - t0B).toFixed(2));

        setDataA({ numbers: numsA, audit: auditA });
        setDataB({ numbers: numsB, audit: auditB });
      } catch (err) {
        console.error("Duel error:", err);
      } finally {
        setIsRunning(false);
      }
    }, 50);
  };

  // Automatically run initial duel
  useEffect(() => {
    runDuel();
  }, []);

  // Render 2D Noise Bitmaps for both A and B
  useEffect(() => {
    const renderCanvas = (
      canvas: HTMLCanvasElement | null,
      numbers: number[] | undefined,
      modulus: number
    ) => {
      if (!canvas || !numbers || numbers.length === 0) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const size = 180;
      canvas.width = size;
      canvas.height = size;
      const imgData = ctx.createImageData(size, size);
      const data = imgData.data;
      const totalPixels = size * size;
      const numLen = numbers.length;
      const isFloat = modulus === 1;

      for (let i = 0; i < totalPixels; i++) {
        const val = numbers[i % numLen];
        const norm = isFloat ? val : val / modulus;
        const gray = Math.floor(Math.max(0, Math.min(1, norm)) * 255);
        const idx = i * 4;
        data[idx] = gray;
        data[idx + 1] = gray;
        data[idx + 2] = gray;
        data[idx + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
    };

    if (dataA) {
      renderCanvas(canvasRefA.current, dataA.numbers, dataA.audit.modulus);
    }
    if (dataB) {
      renderCanvas(canvasRefB.current, dataB.numbers, dataB.audit.modulus);
    }
  }, [dataA, dataB]);

  const algorithmsList: PRNGAlgorithm[] = [
    "randu",
    "pcg32",
    "mt19937",
    "lcg",
    "xorshift",
    "ms",
    "bbs"
  ];

  return (
    <div className="space-y-6">
      {/* Duel Header and Control Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg">
        <div className="border-b border-slate-800 pb-3 mb-4">
          <h2 className="text-base font-bold text-white tracking-tight">
            Komparasi Duel: Uji Tanding 2 Generator PRNG
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Bandingkan perilaku statistik, visual noise, dan tingkat kelulusan NIST secara berdampingan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Generator A (Sisi Kiri)
            </label>
            <select
              value={algoA}
              onChange={(e) => setAlgoA(e.target.value as PRNGAlgorithm)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              {algorithmsList.map((a) => (
                <option key={a} value={a}>
                  {ALGORITHM_METADATA[a].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Generator B (Sisi Kanan)
            </label>
            <select
              value={algoB}
              onChange={(e) => setAlgoB(e.target.value as PRNGAlgorithm)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              {algorithmsList.map((b) => (
                <option key={b} value={b}>
                  {ALGORITHM_METADATA[b].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Seed Bersama
            </label>
            <input
              type="number"
              value={seed}
              onChange={(e) => setSeed(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <button
              onClick={runDuel}
              disabled={isRunning}
              className="w-full rounded-lg bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-500 disabled:opacity-50 transition-colors"
            >
              {isRunning ? "Menjalankan..." : "Mulai Uji Duel"}
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Arena */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pane A */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <div className="flex items-center justify-between">
              <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-300 border border-slate-700">
                Sisi A
              </span>
              <span className="text-xs font-mono text-slate-400">
                {ALGORITHM_METADATA[algoA].period}
              </span>
            </div>
            <h3 className="mt-2 text-base font-bold text-white">
              {ALGORITHM_METADATA[algoA].name}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {ALGORITHM_METADATA[algoA].flawOrCharacteristic}
            </p>
          </div>

          {dataA ? (
            <div className="space-y-4">
              {/* Scorecard Chip */}
              <div
                className={`rounded-lg border p-3 flex items-center justify-between ${
                  dataA.audit.overallPassed
                    ? "border-emerald-500/40 bg-emerald-950/20"
                    : "border-rose-500/40 bg-rose-950/20"
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-semibold ${
                      dataA.audit.overallPassed
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    {dataA.audit.passedCount}/{dataA.audit.totalTests} Uji Lolos
                  </span>
                  <p className="text-[11px] text-slate-300">
                    Entropi: {dataA.audit.shannonEntropy.toFixed(4)} bit/byte
                  </p>
                </div>
                <span className="text-xs font-mono text-blue-400">
                  {dataA.audit.durationMs} ms
                </span>
              </div>

              {/* 2D Bitmap */}
              <div className="flex flex-col items-center p-3 rounded-lg bg-slate-950 border border-slate-800">
                <canvas
                  ref={canvasRefA}
                  className="w-[180px] h-[180px] rounded border border-slate-800 block"
                  style={{ imageRendering: "pixelated" }}
                />
                <span className="text-[11px] text-slate-400 mt-2 font-mono">
                  Noise Bitmap 2D ({algoA})
                </span>
              </div>

              {/* Test Breakdown */}
              <div className="space-y-1.5 text-xs">
                {dataA.audit.tests.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between border-b border-slate-800/60 py-1.5"
                  >
                    <span className="text-slate-300">{t.name}</span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded text-[10px] ${
                        t.passed === true
                          ? "bg-emerald-500/20 text-emerald-400"
                          : t.passed === false
                          ? "bg-rose-500/20 text-rose-400"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {t.passed === true ? "LULUS" : t.passed === false ? "GAGAL" : "N/A"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              Memproses data...
            </div>
          )}
        </div>

        {/* Pane B */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <div className="flex items-center justify-between">
              <span className="rounded bg-blue-600/20 px-2 py-0.5 text-xs font-semibold text-blue-400 border border-blue-500/40">
                Sisi B
              </span>
              <span className="text-xs font-mono text-slate-400">
                {ALGORITHM_METADATA[algoB].period}
              </span>
            </div>
            <h3 className="mt-2 text-base font-bold text-white">
              {ALGORITHM_METADATA[algoB].name}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {ALGORITHM_METADATA[algoB].flawOrCharacteristic}
            </p>
          </div>

          {dataB ? (
            <div className="space-y-4">
              {/* Scorecard Chip */}
              <div
                className={`rounded-lg border p-3 flex items-center justify-between ${
                  dataB.audit.overallPassed
                    ? "border-emerald-500/40 bg-emerald-950/20"
                    : "border-rose-500/40 bg-rose-950/20"
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-semibold ${
                      dataB.audit.overallPassed
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    {dataB.audit.passedCount}/{dataB.audit.totalTests} Uji Lolos
                  </span>
                  <p className="text-[11px] text-slate-300">
                    Entropi: {dataB.audit.shannonEntropy.toFixed(4)} bit/byte
                  </p>
                </div>
                <span className="text-xs font-mono text-blue-400">
                  {dataB.audit.durationMs} ms
                </span>
              </div>

              {/* 2D Bitmap */}
              <div className="flex flex-col items-center p-3 rounded-lg bg-slate-950 border border-slate-800">
                <canvas
                  ref={canvasRefB}
                  className="w-[180px] h-[180px] rounded border border-slate-800 block"
                  style={{ imageRendering: "pixelated" }}
                />
                <span className="text-[11px] text-slate-400 mt-2 font-mono">
                  Noise Bitmap 2D ({algoB})
                </span>
              </div>

              {/* Test Breakdown */}
              <div className="space-y-1.5 text-xs">
                {dataB.audit.tests.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between border-b border-slate-800/60 py-1.5"
                  >
                    <span className="text-slate-300">{t.name}</span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded text-[10px] ${
                        t.passed === true
                          ? "bg-emerald-500/20 text-emerald-400"
                          : t.passed === false
                          ? "bg-rose-500/20 text-rose-400"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {t.passed === true ? "LULUS" : t.passed === false ? "GAGAL" : "N/A"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              Memproses data...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
