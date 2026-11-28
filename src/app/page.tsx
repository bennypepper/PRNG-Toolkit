"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { Navbar, ActiveTab } from "../components/Navbar";
import { ExecutiveScorecard } from "../components/ExecutiveScorecard";
import { GeneratorPanel } from "../components/GeneratorPanel";
import { TestResultsList } from "../components/TestResultsList";
import { NoiseCanvas2D } from "../components/NoiseCanvas2D";
import { SideBySideDuel } from "../components/SideBySideDuel";
import { EducationTab } from "../components/EducationTab";
import { AboutSection } from "../components/AboutSection";
import { usePRNGWorker } from "../hooks/usePRNGWorker";
import {
  PRNGAlgorithm,
  LCGParams,
  ALGORITHM_METADATA
} from "../lib/prng/algorithms";
import { Language, TRANSLATIONS } from "../lib/i18n/translations";

const Hyperplane3D = dynamic(
  () => import("../components/Hyperplane3D").then((mod) => mod.Hyperplane3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col h-full justify-between">
        <div>
          <div className="h-[42px] mb-3" />
          <div
            className="w-full aspect-square rounded border flex items-center justify-center"
            style={{ background: "var(--canvas)", borderColor: "var(--line)" }}
          >
            <span className="text-xs font-mono" style={{ color: "#9BA1A8" }}>
              Loading WebGL 3D Cube...
            </span>
          </div>
        </div>
      </div>
    )
  }
);

function subscribeLang(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener("prng-lang-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("prng-lang-change", callback);
  };
}

function getLangSnapshot(): Language {
  try {
    const saved = localStorage.getItem("prng-lang");
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return "en";
}

function getLangServerSnapshot(): Language {
  return "en";
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("generator");
  const language = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<PRNGAlgorithm>("mt19937");
  const [seed, setSeed] = useState<number>(42);
  const [sampleCount, setSampleCount] = useState<number>(10000);

  const t = TRANSLATIONS[language];

  const {
    isComputing,
    progress,
    stage,
    result,
    error,
    generate,
    auditData,
    cancel
  } = usePRNGWorker();

  const initialRunRef = useRef(false);

  const handleLanguageChange = (lang: Language) => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
    try {
      localStorage.setItem("prng-lang", lang);
    } catch {
      // Ignore storage access restrictions
    }
    window.dispatchEvent(new Event("prng-lang-change"));
  };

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

  const handleRunAuditUploaded = (numbers: number[], modulus: number, filename: string) => {
    auditData(numbers, modulus, filename);
  };

  const resultSource = result?.source ?? "generator";
  const displayedAlgo = result?.algorithm ?? selectedAlgorithm;
  const displayedSeed = result?.seed ?? seed;
  const currentMeta = t.algoMeta[displayedAlgo] || ALGORITHM_METADATA[displayedAlgo];

  return (
    <div
      className="min-h-screen py-6 px-3 sm:px-6 lg:px-10 transition-colors"
      style={{ background: "var(--bg)" }}
    >
      {/* Outer App Frame: Fluid Widescreen utilizing screen estate */}
      <div
        className="w-full max-w-[1600px] mx-auto rounded-lg overflow-hidden border shadow-sm transition-colors"
        style={{
          borderColor: "var(--line-strong)",
          background: "var(--bg)"
        }}
      >
        <Navbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          language={language}
          onLanguageChange={handleLanguageChange}
          t={t}
        />

        {error && (
          <div
            role="alert"
            className="p-4 text-xs border-b"
            style={{
              background: "var(--fail-tint)",
              borderColor: "var(--line)",
              color: "var(--fail)"
            }}
          >
            <strong>{t.workerErrorTitle}</strong> {error}
          </div>
        )}

        {activeTab === "generator" && (
          <div>
            {/* Verdict Section / Executive Scorecard */}
            <ExecutiveScorecard
              audit={result?.auditSummary || null}
              numbers={result?.numbers || null}
              source={resultSource}
              algorithmName={currentMeta?.name || displayedAlgo}
              seed={displayedSeed}
              datasetLabel={result?.datasetLabel}
              isComputing={isComputing}
              progress={progress}
              stage={stage}
              onCancel={cancel}
              t={t}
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
              t={t}
            />

            {/* 2D & 3D Visualizations */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 py-7 sm:px-8 sm:py-8 border-b"
              style={{ borderColor: "var(--line)" }}
            >
              <NoiseCanvas2D
                numbers={result?.numbers || null}
                modulus={result?.modulus || ALGORITHM_METADATA[selectedAlgorithm].defaultModulus}
                t={t}
              />
              <Hyperplane3D
                numbers={result?.numbers || null}
                modulus={result?.modulus || ALGORITHM_METADATA[selectedAlgorithm].defaultModulus}
                t={t}
              />
            </div>

            {/* Statistical Test Results List */}
            <TestResultsList
              key={result?.requestId ?? 0}
              tests={result?.auditSummary?.tests || null}
              t={t}
            />
          </div>
        )}

        {activeTab === "duel" && <SideBySideDuel t={t} />}

        {activeTab === "education" && <EducationTab language={language} />}

        {activeTab === "about" && <AboutSection t={t} />}
      </div>

      {/* Footer */}
      <footer
        className="w-full max-w-[1600px] mx-auto mt-8 px-4 sm:px-6 py-6 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-[12.5px] transition-colors"
        style={{
          borderColor: "var(--line)",
          color: "var(--ink-soft)"
        }}
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2 sm:gap-4">
          <span className="serif font-semibold text-sm" style={{ color: "var(--ink)" }}>
            PRNG Toolkit
          </span>
          <span style={{ color: "var(--ink-faint)" }}>{t.footerCopyright}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <span className="text-xs">
            {t.footerCreatedBy}{" "}
            <strong style={{ color: "var(--ink)" }}>Benny Pepper</strong>
          </span>

          <a
            href="https://github.com/bennypepper/PRNG-Toolkit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
            style={{ color: "var(--accent)" }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span>{t.footerRepoLink}</span>
          </a>

          <span className="text-xs tnum hidden sm:inline" style={{ color: "var(--ink-faint)" }}>
            {t.footerTech}
          </span>
        </div>
      </footer>
    </div>
  );
}
