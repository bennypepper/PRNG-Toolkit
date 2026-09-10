"use client";

import React, { useState, useEffect } from "react";
import { TestResult } from "../lib/stats/tests";
import { MathFormula } from "./MathFormula";
import { StatChart } from "./StatChart";

interface TestResultsListProps {
  tests: TestResult[] | null;
}

const TEST_FORMULAS: Record<string, string> = {
  monobit: "s_{obs} = \\frac{|S_n|}{\\sqrt{n}}, \\quad P\\text{-value} = \\text{erfc}\\left(\\frac{s_{obs}}{\\sqrt{2}}\\right)",
  runs: "P\\text{-value} = \\text{erfc}\\left(\\frac{|V_n - 2n\\pi(1-\\pi)|}{2\\sqrt{2n}\\,\\pi(1-\\pi)}\\right)",
  "chi-square": "\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2(k-1)",
  autocorrelation: "r_1 = \\frac{\\sum_{i=1}^{n-1} (X_i - \\bar{X})(X_{i+1} - \\bar{X})}{\\sum_{i=1}^{n} (X_i - \\bar{X})^2}, \\quad Z = r_1 \\sqrt{n}",
  poker: "X^2 = \\sum_{j=1}^{7} \\frac{(F_j - n \\cdot p_j)^2}{n \\cdot p_j} \\sim \\chi^2(6)"
};

export const TestResultsList: React.FC<TestResultsListProps> = ({ tests }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Auto-expand failed tests whenever tests update
  useEffect(() => {
    if (!tests) return;
    const initialExpanded: Record<string, boolean> = {};
    tests.forEach((t) => {
      // Failed tests are expanded by default to immediately disclose anomalies
      if (t.passed === false) {
        initialExpanded[t.id] = true;
      }
    });
    setExpanded(initialExpanded);
  }, [tests]);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    if (!tests) return;
    const all: Record<string, boolean> = {};
    tests.forEach((t) => {
      all[t.id] = true;
    });
    setExpanded(all);
  };

  const collapseAll = () => {
    setExpanded({});
  };

  if (!tests || tests.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 text-center">
        <p className="text-xs text-slate-400">
          Belum ada hasil uji statistik yang tersedia.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div>
          <h3 className="text-sm font-semibold text-white">
            Rincian Pengujian Hipotesis Statistik (NIST SP 800-22)
          </h3>
          <p className="text-xs text-slate-400">
            Klik kartu untuk memeriksa formulasi matematis, nilai observasi, dan kurva distribusi
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={expandAll}
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            Buka Semua
          </button>
          <span className="text-slate-600 text-xs">|</span>
          <button
            onClick={collapseAll}
            className="text-xs text-slate-400 hover:text-slate-300 transition-colors"
          >
            Tutup Semua
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {tests.map((test) => {
          const isExpanded = !!expanded[test.id];
          const isPassed = test.passed === true;
          const isFailed = test.passed === false;

          return (
            <div
              key={test.id}
              className={`rounded-xl border transition-all ${
                isFailed
                  ? "border-rose-500/40 bg-rose-950/15"
                  : isPassed
                  ? "border-slate-800 bg-slate-900/60 hover:border-slate-700"
                  : "border-slate-800 bg-slate-900/40"
              }`}
            >
              {/* Header / Tier 2 Row */}
              <div
                onClick={() => toggleExpand(test.id)}
                className="flex items-center justify-between p-4 cursor-pointer select-none"
              >
                <div className="flex items-center space-x-3">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border ${
                      isPassed
                        ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                        : isFailed
                        ? "bg-rose-500/20 text-rose-400 border-rose-500/40"
                        : "bg-slate-800 text-slate-400 border-slate-700"
                    }`}
                  >
                    {isPassed ? "LULUS" : isFailed ? "GAGAL" : "N/A"}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-tight">
                      {test.name}
                    </h4>
                    <p className="text-xs text-slate-400 hidden sm:block">
                      {test.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="rounded bg-slate-800/80 px-2.5 py-1 text-xs font-mono text-slate-300 border border-slate-700/60">
                    {test.summaryMetric}
                  </span>
                  <span className="text-slate-400 text-xs font-mono">
                    {isExpanded ? "[Tutup]" : "[Rincian]"}
                  </span>
                </div>
              </div>

              {/* Tier 3: Expanded Detail */}
              {isExpanded && (
                <div className="border-t border-slate-800/80 p-4 space-y-4 bg-slate-950/40">
                  {/* Hypothesis and Criteria */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
                      <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-wider block mb-1">
                        Hipotesis Nol (H0)
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {test.nullHypothesis}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
                      <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block mb-1">
                        Kriteria Ambang Batas
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-mono">
                        {test.thresholdCriteria}
                      </p>
                    </div>
                  </div>

                  {/* Mathematical Formula */}
                  {TEST_FORMULAS[test.id] && (
                    <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                        Formulasi Matematis (NIST Standard)
                      </span>
                      <div className="py-1">
                        <MathFormula math={TEST_FORMULAS[test.id]} />
                      </div>
                    </div>
                  )}

                  {/* Charts if available */}
                  {test.chartType && test.chartData && (
                    <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                        Grafik Distribusi Frekuensi Observasi vs Ekspektasi
                      </span>
                      <StatChart type={test.chartType} data={test.chartData} />
                    </div>
                  )}

                  {/* Details Table */}
                  <div className="rounded-lg bg-slate-900/80 p-3 border border-slate-800">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                      Daftar Metrik Terkalkulasi
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {Object.entries(test.details).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between border-b border-slate-800/60 py-1.5"
                        >
                          <span className="text-slate-400">{key}:</span>
                          <span className="font-mono font-medium text-slate-200">
                            {typeof value === "number" ? value.toLocaleString() : value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
