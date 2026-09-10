"use client";

import React, { useState, useEffect, useRef } from "react";
import { Navbar, ActiveTab } from "../components/Navbar";
import { ExecutiveScorecard } from "../components/ExecutiveScorecard";
import { GeneratorPanel } from "../components/GeneratorPanel";
import { TestResultsList } from "../components/TestResultsList";
import { NoiseCanvas2D } from "../components/NoiseCanvas2D";
import { Hyperplane3D } from "../components/Hyperplane3D";
import { SideBySideDuel } from "../components/SideBySideDuel";
import { EducationTab } from "../components/EducationTab";
import { usePRNGWorker } from "../hooks/usePRNGWorker";
import {
  PRNGAlgorithm,
  LCGParams,
  ALGORITHM_METADATA
} from "../lib/prng/algorithms";

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("generator");
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<PRNGAlgorithm>("mt19937");
  const [seed, setSeed] = useState<number>(42);
  const [sampleCount, setSampleCount] = useState<number>(10000);

  const {
    isComputing,
    progress,
    stage,
    result,
    error,
    generate,
    auditData
  } = usePRNGWorker();

  const initialRunRef = useRef(false);

  // Auto-run MT19937 with seed 42 on first load
  useEffect(() => {
    if (!initialRunRef.current) {
      initialRunRef.current = true;
      // Delay slightly for worker instantiation
      const timer = setTimeout(() => {
        generate("mt19937", 42, 10000);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [generate]);

  const handleRunGenerate = (
    algo: PRNGAlgorithm,
    s: number,
    count: number,
    lcgParams?: LCGParams,
    msDigits?: number
  ) => {
    setSelectedAlgorithm(algo);
    setSeed(s);
    setSampleCount(count);
    generate(algo, s, count, lcgParams, msDigits);
  };

  const handleRunAuditUploaded = (numbers: number[], modulus: number) => {
    auditData(numbers, modulus);
  };

  const currentMeta = ALGORITHM_METADATA[selectedAlgorithm];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 space-y-6">
        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-xs text-rose-300">
            <strong>Kesalahan Worker:</strong> {error}
          </div>
        )}

        {activeTab === "generator" && (
          <div className="space-y-6">
            {/* Tier 1: Executive Scorecard Banner */}
            <ExecutiveScorecard
              audit={result?.auditSummary || null}
              numbers={result?.numbers || null}
              algorithmName={currentMeta?.name || selectedAlgorithm}
              seed={seed}
              isComputing={isComputing}
              progress={progress}
              stage={stage}
            />

            {/* Generator Configuration Panel */}
            <GeneratorPanel
              onRunGenerate={handleRunGenerate}
              onRunAuditUploaded={handleRunAuditUploaded}
              isComputing={isComputing}
              selectedAlgorithm={selectedAlgorithm}
              setSelectedAlgorithm={setSelectedAlgorithm}
              seed={seed}
              setSeed={setSeed}
              sampleCount={sampleCount}
              setSampleCount={setSampleCount}
            />

            {/* 2D & 3D Visualizer Suite */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <NoiseCanvas2D
                numbers={result?.numbers || null}
                modulus={result?.modulus || currentMeta.defaultModulus}
                algorithmName={currentMeta?.name || selectedAlgorithm}
              />
              <Hyperplane3D
                numbers={result?.numbers || null}
                modulus={result?.modulus || currentMeta.defaultModulus}
                algorithmName={currentMeta?.name || selectedAlgorithm}
              />
            </div>

            {/* Tier 2 & 3: Detailed Statistical Hypothesis Test Cards */}
            <TestResultsList tests={result?.auditSummary?.tests || null} />
          </div>
        )}

        {activeTab === "duel" && <SideBySideDuel />}

        {activeTab === "education" && <EducationTab />}
      </main>

      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            PRNG Toolkit: The Science of Chaos (Standar Evaluasi NIST SP 800-22)
          </p>
          <p className="font-mono text-slate-400">
            Web Worker Multithreaded Engine | Next.js 16 | React 19 | Three.js
          </p>
        </div>
      </footer>
    </div>
  );
}
