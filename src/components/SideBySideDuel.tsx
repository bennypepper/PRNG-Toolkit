"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { PRNGAlgorithm, ALGORITHM_METADATA } from "../lib/prng/algorithms";
import { usePRNGWorker } from "../hooks/usePRNGWorker";
import { Translations } from "../lib/i18n/translations";

interface SideBySideDuelProps {
  t: Translations;
}

const DUEL_SAMPLE_OPTIONS = [1000, 10000, 50000, 100000];

export const SideBySideDuel: React.FC<SideBySideDuelProps> = ({ t }) => {
  const [algoA, setAlgoA] = useState<PRNGAlgorithm>("randu");
  const [algoB, setAlgoB] = useState<PRNGAlgorithm>("pcg32");
  const [seed, setSeed] = useState<number>(43);
  const [count, setCount] = useState<number>(10000);

  const workerA = usePRNGWorker();
  const workerB = usePRNGWorker();

  const canvasRefA = useRef<HTMLCanvasElement | null>(null);
  const canvasRefB = useRef<HTMLCanvasElement | null>(null);
  const initialRunRef = useRef<boolean>(false);

  const isRunning = workerA.isComputing || workerB.isComputing;

  const runDuel = useCallback(
    (
      nextAlgoA: PRNGAlgorithm = algoA,
      nextAlgoB: PRNGAlgorithm = algoB,
      nextSeed: number = seed,
      nextCount: number = count
    ) => {
      workerA.generate(nextAlgoA, nextSeed, nextCount);
      workerB.generate(nextAlgoB, nextSeed, nextCount);
    },
    [algoA, algoB, seed, count, workerA, workerB]
  );

  useEffect(() => {
    if (!initialRunRef.current) {
      initialRunRef.current = true;
      const timer = setTimeout(() => {
        workerA.generate("randu", 43, 10000);
        workerB.generate("pcg32", 43, 10000);
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [workerA, workerB]);

  // Render 2D Noise Bitmaps
  useEffect(() => {
    const renderCanvas = (
      canvas: HTMLCanvasElement | null,
      numbers: number[] | undefined,
      modulus: number
    ) => {
      if (!canvas || !numbers || numbers.length === 0) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const size = 200;
      canvas.width = size;
      canvas.height = size;
      const imgData = ctx.createImageData(size, size);
      const data = imgData.data;
      const totalPixels = size * size;
      const numLen = numbers.length;
      const safeMod = modulus > 0 ? modulus : 4294967296;
      const isFloat = safeMod === 1;

      for (let i = 0; i < totalPixels; i++) {
        const val = numbers[i % numLen];
        const norm = isFloat ? val : val / safeMod;
        const gray = Math.floor(Math.max(0, Math.min(1, norm)) * 255);
        const idx = i * 4;
        data[idx] = gray;
        data[idx + 1] = gray;
        data[idx + 2] = gray;
        data[idx + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
    };

    if (workerA.result) {
      renderCanvas(
        canvasRefA.current,
        workerA.result.numbers,
        workerA.result.auditSummary.modulus
      );
    }
    if (workerB.result) {
      renderCanvas(
        canvasRefB.current,
        workerB.result.numbers,
        workerB.result.auditSummary.modulus
      );
    }
  }, [workerA.result, workerB.result]);

  const algorithmsList: PRNGAlgorithm[] = [
    "randu",
    "pcg32",
    "mt19937",
    "lcg",
    "xorshift",
    "ms",
    "bbs"
  ];

  const renderPane = (
    sideLabel: string,
    accentLabel: boolean,
    algo: PRNGAlgorithm,
    worker: ReturnType<typeof usePRNGWorker>,
    canvasRef: React.RefObject<HTMLCanvasElement | null>
  ) => {
    const audit = worker.result?.auditSummary || null;
    const meta = t.algoMeta[algo] || ALGORITHM_METADATA[algo];

    return (
      <div className="border rounded-md p-5 sm:p-6 space-y-5" style={{ borderColor: "var(--line)" }}>
        <div className="border-b pb-3.5" style={{ borderColor: "var(--line)" }}>
          <div className="flex justify-between items-center mb-1">
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: accentLabel ? "var(--accent)" : "var(--ink-faint)" }}
            >
              {sideLabel}
            </span>
            <span className="text-xs tnum" style={{ color: "var(--ink-faint)" }}>
              {meta.period}
            </span>
          </div>
          <h3 className="serif text-lg font-semibold" style={{ color: "var(--ink)" }}>
            {meta.name}
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>
            {meta.flawOrCharacteristic}
          </p>
        </div>

        {worker.error && (
          <div
            className="p-3 rounded text-xs"
            style={{ background: "var(--fail-tint)", color: "var(--fail)" }}
          >
            {worker.error}
          </div>
        )}

        {worker.isComputing && (
          <div
            className="p-3 rounded text-xs flex items-center justify-between"
            style={{ background: "var(--accent-tint)", color: "var(--accent)" }}
          >
            <span>{t.duelRunningBtn}</span>
            <span className="font-mono tnum">{worker.progress}%</span>
          </div>
        )}

        {audit && (
          <div className="space-y-4">
            <div
              className="flex justify-between items-center p-3 rounded"
              style={{
                background: audit.overallPassed ? "var(--pass-tint)" : "var(--fail-tint)",
                color: audit.overallPassed ? "var(--pass)" : "var(--fail)"
              }}
            >
              <div>
                <span className="text-xs font-semibold">
                  {t.duelTestsPassed(audit.passedCount, audit.totalTests)}
                </span>
                <div className="text-[11.5px] tnum mt-0.5" style={{ color: "var(--ink-soft)" }}>
                  {t.duelEntropyLabel} {audit.shannonEntropy.toFixed(4)} bit/byte
                </div>
              </div>
              <span className="text-xs tnum" style={{ color: "var(--ink-soft)" }}>
                {audit.durationMs} ms
              </span>
            </div>

            {/* 2D Noise Canvas */}
            <div
              className="w-full aspect-square max-w-[200px] mx-auto rounded overflow-hidden border"
              style={{ background: "var(--canvas)", borderColor: "var(--line)" }}
            >
              <canvas
                ref={canvasRef}
                className="w-full h-full block"
                style={{ imageRendering: "pixelated" }}
              />
            </div>

            {/* Tests */}
            <div className="border rounded overflow-hidden" style={{ borderColor: "var(--line)" }}>
              {audit.tests.map((testItem, idx) => {
                const isLast = idx === audit.tests.length - 1;
                const isPass = testItem.passed === true;
                const isNa = testItem.passed === "N/A";
                const statusColor = isNa
                  ? "var(--ink-faint)"
                  : isPass
                  ? "var(--pass)"
                  : "var(--fail)";
                const statusLabel = isNa
                  ? t.testNaLabel
                  : isPass
                  ? t.testPassedLabel
                  : t.testFailedLabel;

                return (
                  <div
                    key={testItem.id}
                    className="flex justify-between items-center px-3 py-2 text-xs gap-2"
                    style={{ borderBottom: isLast ? "none" : "1px solid var(--line)" }}
                  >
                    <span style={{ color: "var(--ink)" }}>
                      {t.testMeta[testItem.id]?.name || testItem.id}
                    </span>
                    <span className="font-medium tnum shrink-0" style={{ color: statusColor }}>
                      {statusLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="px-4 py-7 sm:px-8 sm:py-8 space-y-8">
      {/* Control Header */}
      <div className="border-b pb-6" style={{ borderColor: "var(--line)" }}>
        <h2 className="serif text-2xl font-semibold mb-1" style={{ color: "var(--ink)" }}>
          {t.duelTitle}
        </h2>
        <p className="text-[13px] mb-6" style={{ color: "var(--ink-soft)" }}>
          {t.duelSubtitle}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div>
            <label
              htmlFor="duel-algo-a"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: "var(--ink-soft)" }}
            >
              {t.duelSideA}
            </label>
            <select
              id="duel-algo-a"
              value={algoA}
              onChange={(e) => setAlgoA(e.target.value as PRNGAlgorithm)}
              className="w-full border rounded-md px-3 py-2 text-xs cursor-pointer hover:border-[var(--line-strong)]"
              style={{
                background: "var(--bg)",
                borderColor: "var(--line-strong)",
                color: "var(--ink)"
              }}
            >
              {algorithmsList.map((a) => (
                <option key={a} value={a}>
                  {t.algoMeta[a]?.name || ALGORITHM_METADATA[a].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="duel-algo-b"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: "var(--ink-soft)" }}
            >
              {t.duelSideB}
            </label>
            <select
              id="duel-algo-b"
              value={algoB}
              onChange={(e) => setAlgoB(e.target.value as PRNGAlgorithm)}
              className="w-full border rounded-md px-3 py-2 text-xs cursor-pointer hover:border-[var(--line-strong)]"
              style={{
                background: "var(--bg)",
                borderColor: "var(--line-strong)",
                color: "var(--ink)"
              }}
            >
              {algorithmsList.map((b) => (
                <option key={b} value={b}>
                  {t.algoMeta[b]?.name || ALGORITHM_METADATA[b].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="duel-seed-input"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: "var(--ink-soft)" }}
            >
              {t.duelSeedLabel}
            </label>
            <input
              id="duel-seed-input"
              type="number"
              step={1}
              value={seed}
              onChange={(e) => setSeed(Math.trunc(Number(e.target.value)) || 0)}
              className="w-full border rounded-md px-3 py-2 text-xs tnum font-mono"
              style={{
                background: "var(--bg)",
                borderColor: "var(--line-strong)",
                color: "var(--ink)"
              }}
            />
          </div>

          <div>
            <label
              htmlFor="duel-count-select"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: "var(--ink-soft)" }}
            >
              {t.duelSampleLabel}
            </label>
            <select
              id="duel-count-select"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full border rounded-md px-3 py-2 text-xs tnum font-mono cursor-pointer"
              style={{
                background: "var(--bg)",
                borderColor: "var(--line-strong)",
                color: "var(--ink)"
              }}
            >
              {DUEL_SAMPLE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => runDuel()}
              disabled={isRunning}
              className="flex-1 text-white font-semibold py-2 px-4 rounded-md text-xs cursor-pointer transition-all hover:opacity-90 active:scale-95 active:font-bold disabled:opacity-50 shadow-xs"
              style={{ background: "var(--accent)" }}
            >
              {isRunning ? t.duelRunningBtn : t.duelStartBtn}
            </button>
            {isRunning && (
              <button
                type="button"
                onClick={() => {
                  workerA.cancel();
                  workerB.cancel();
                }}
                className="px-3 py-2 rounded-md border text-xs font-medium cursor-pointer hover:bg-[var(--bg-subtle)]"
                style={{ borderColor: "var(--line-strong)", color: "var(--fail)" }}
              >
                {t.btnCancel}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Side-by-side Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {renderPane(t.duelSideA, false, algoA, workerA, canvasRefA)}
        {renderPane(t.duelSideB, true, algoB, workerB, canvasRefB)}
      </div>
    </div>
  );
};
