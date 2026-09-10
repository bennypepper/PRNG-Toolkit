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
      const timer = setTimeout(() => {
        generate("mt19937", 42, 10000);
      }, 80);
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
    <div className="min-h-screen py-8 px-3 sm:px-6 transition-colors" style={{ background: "var(--bg)" }}>
      {/* Outer App Frame */}
      <div
        className="max-w-[1180px] mx-auto rounded overflow-hidden border shadow-sm transition-colors"
        style={{
          borderColor: "var(--line-strong)",
          background: "var(--bg)"
        }}
      >
        <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

        {error && (
          <div
            className="p-4 text-xs border-b"
            style={{
              background: "var(--fail-tint)",
              borderColor: "var(--line)",
              color: "var(--fail)"
            }}
          >
            <strong>Kesalahan Worker:</strong> {error}
          </div>
        )}

        {activeTab === "generator" && (
          <div>
            {/* Verdict Section / Executive Scorecard */}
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

            {/* 2D & 3D Visualizations */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 py-8 sm:px-8 border-b"
              style={{ borderColor: "var(--line)" }}
            >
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

            {/* Statistical Test Results List */}
            <TestResultsList tests={result?.auditSummary?.tests || null} />
          </div>
        )}

        {activeTab === "duel" && <SideBySideDuel />}

        {activeTab === "education" && <EducationTab />}
      </div>

      {/* Subtle Footer */}
      <footer className="max-w-[1180px] mx-auto mt-6 px-2 text-[12px] flex flex-col sm:flex-row justify-between items-center gap-2" style={{ color: "var(--ink-faint)" }}>
        <span>PRNG Toolkit: The Science of Chaos (Standar Evaluasi NIST SP 800-22)</span>
        <span className="tnum">Web Worker Multithreaded Engine · Next.js 16 · React 19 · Three.js</span>
      </footer>
    </div>
  );
}
