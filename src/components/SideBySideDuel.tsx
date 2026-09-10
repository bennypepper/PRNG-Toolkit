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
import { Translations } from "../lib/i18n/translations";

interface SideBySideDuelProps {
  t: Translations;
}

export const SideBySideDuel: React.FC<SideBySideDuelProps> = ({ t }) => {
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
    }, 40);
  };

  useEffect(() => {
    runDuel();
  }, []);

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
    <div className="px-6 py-8 sm:px-8 space-y-8">
      {/* Control Header */}
      <div className="border-b pb-6" style={{ borderColor: "var(--line)" }}>
        <h2 className="serif text-2xl font-semibold mb-1" style={{ color: "var(--ink)" }}>
          {t.duelTitle}
        </h2>
        <p className="text-[13px] mb-6" style={{ color: "var(--ink-soft)" }}>
          {t.duelSubtitle}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--ink-soft)" }}>
              {t.duelSideA}
            </label>
            <select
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
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--ink-soft)" }}>
              {t.duelSideB}
            </label>
            <select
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
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--ink-soft)" }}>
              {t.duelSeedLabel}
            </label>
            <input
              type="number"
              value={seed}
              onChange={(e) => setSeed(Number(e.target.value))}
              className="w-full border rounded-md px-3 py-2 text-xs tnum font-mono"
              style={{
                background: "var(--bg)",
                borderColor: "var(--line-strong)",
                color: "var(--ink)"
              }}
            />
          </div>

          <div>
            <button
              onClick={runDuel}
              disabled={isRunning}
              className="w-full text-white font-semibold py-2 px-4 rounded-md text-xs cursor-pointer transition-all hover:opacity-90 active:scale-95 active:font-bold disabled:opacity-50 shadow-xs"
              style={{ background: "var(--accent)" }}
            >
              {isRunning ? t.duelRunningBtn : t.duelStartBtn}
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-side Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pane A */}
        <div className="border rounded-md p-6 space-y-5" style={{ borderColor: "var(--line)" }}>
          <div className="border-b pb-3.5" style={{ borderColor: "var(--line)" }}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ink-faint)" }}>
                {t.duelSideA}
              </span>
              <span className="text-xs tnum" style={{ color: "var(--ink-faint)" }}>
                {t.algoMeta[algoA]?.period || ALGORITHM_METADATA[algoA].period}
              </span>
            </div>
            <h3 className="serif text-lg font-semibold" style={{ color: "var(--ink)" }}>
              {t.algoMeta[algoA]?.name || ALGORITHM_METADATA[algoA].name}
            </h3>
            <p className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>
              {t.algoMeta[algoA]?.flawOrCharacteristic || ALGORITHM_METADATA[algoA].flawOrCharacteristic}
            </p>
          </div>

          {dataA && (
            <div className="space-y-4">
              <div
                className="flex justify-between items-center p-3 rounded"
                style={{
                  background: dataA.audit.overallPassed ? "var(--pass-tint)" : "var(--fail-tint)",
                  color: dataA.audit.overallPassed ? "var(--pass)" : "var(--fail)"
                }}
              >
                <div>
                  <span className="text-xs font-semibold">
                    {t.duelTestsPassed(dataA.audit.passedCount, dataA.audit.totalTests)}
                  </span>
                  <div className="text-[11.5px] tnum mt-0.5" style={{ color: "var(--ink-soft)" }}>
                    {t.duelEntropyLabel} {dataA.audit.shannonEntropy.toFixed(4)} bit/byte
                  </div>
                </div>
                <span className="text-xs tnum" style={{ color: "var(--ink-soft)" }}>
                  {dataA.audit.durationMs} ms
                </span>
              </div>

              {/* 2D Noise Canvas */}
              <div
                className="w-full aspect-square max-w-[200px] mx-auto rounded overflow-hidden"
                style={{ background: "var(--canvas)" }}
              >
                <canvas
                  ref={canvasRefA}
                  className="w-full h-full block"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>

              {/* Tests */}
              <div className="border rounded overflow-hidden" style={{ borderColor: "var(--line)" }}>
                {dataA.audit.tests.map((testItem) => (
                  <div
                    key={testItem.id}
                    className="flex justify-between items-center px-3 py-2 border-b text-xs"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span style={{ color: "var(--ink)" }}>
                      {t.testMeta[testItem.id]?.name || testItem.name}
                    </span>
                    <span
                      className="font-medium tnum"
                      style={{ color: testItem.passed === true ? "var(--pass)" : "var(--fail)" }}
                    >
                      {testItem.passed === true ? t.testPassedLabel : t.testFailedLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Pane B */}
        <div className="border rounded-md p-6 space-y-5" style={{ borderColor: "var(--line)" }}>
          <div className="border-b pb-3.5" style={{ borderColor: "var(--line)" }}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                {t.duelSideB}
              </span>
              <span className="text-xs tnum" style={{ color: "var(--ink-faint)" }}>
                {t.algoMeta[algoB]?.period || ALGORITHM_METADATA[algoB].period}
              </span>
            </div>
            <h3 className="serif text-lg font-semibold" style={{ color: "var(--ink)" }}>
              {t.algoMeta[algoB]?.name || ALGORITHM_METADATA[algoB].name}
            </h3>
            <p className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>
              {t.algoMeta[algoB]?.flawOrCharacteristic || ALGORITHM_METADATA[algoB].flawOrCharacteristic}
            </p>
          </div>

          {dataB && (
            <div className="space-y-4">
              <div
                className="flex justify-between items-center p-3 rounded"
                style={{
                  background: dataB.audit.overallPassed ? "var(--pass-tint)" : "var(--fail-tint)",
                  color: dataB.audit.overallPassed ? "var(--pass)" : "var(--fail)"
                }}
              >
                <div>
                  <span className="text-xs font-semibold">
                    {t.duelTestsPassed(dataB.audit.passedCount, dataB.audit.totalTests)}
                  </span>
                  <div className="text-[11.5px] tnum mt-0.5" style={{ color: "var(--ink-soft)" }}>
                    {t.duelEntropyLabel} {dataB.audit.shannonEntropy.toFixed(4)} bit/byte
                  </div>
                </div>
                <span className="text-xs tnum" style={{ color: "var(--ink-soft)" }}>
                  {dataB.audit.durationMs} ms
                </span>
              </div>

              {/* 2D Noise Canvas */}
              <div
                className="w-full aspect-square max-w-[200px] mx-auto rounded overflow-hidden"
                style={{ background: "var(--canvas)" }}
              >
                <canvas
                  ref={canvasRefB}
                  className="w-full h-full block"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>

              {/* Tests */}
              <div className="border rounded overflow-hidden" style={{ borderColor: "var(--line)" }}>
                {dataB.audit.tests.map((testItem) => (
                  <div
                    key={testItem.id}
                    className="flex justify-between items-center px-3 py-2 border-b text-xs"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span style={{ color: "var(--ink)" }}>
                      {t.testMeta[testItem.id]?.name || testItem.name}
                    </span>
                    <span
                      className="font-medium tnum"
                      style={{ color: testItem.passed === true ? "var(--pass)" : "var(--fail)" }}
                    >
                      {testItem.passed === true ? t.testPassedLabel : t.testFailedLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
