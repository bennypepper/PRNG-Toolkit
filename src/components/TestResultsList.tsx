"use client";

import React, { useState, useEffect } from "react";
import { TestResult } from "../lib/stats/tests";
import { MathFormula } from "./MathFormula";
import { StatChart } from "./StatChart";
import { Translations } from "../lib/i18n/translations";

interface TestResultsListProps {
  tests: TestResult[] | null;
  t: Translations;
}

const TEST_FORMULAS: Record<string, string> = {
  monobit: "s_{obs} = \\frac{|S_n|}{\\sqrt{n}}, \\quad P\\text{-value} = \\text{erfc}\\left(\\frac{s_{obs}}{\\sqrt{2}}\\right)",
  runs: "P\\text{-value} = \\text{erfc}\\left(\\frac{|V_n - 2n\\pi(1-\\pi)|}{2\\sqrt{2n}\\,\\pi(1-\\pi)}\\right)",
  chisquare: "\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2(k-1)",
  "chi-square": "\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2(k-1)",
  autocorrelation: "r_1 = \\frac{\\sum_{i=1}^{n-1} (X_i - \\bar{X})(X_{i+1} - \\bar{X})}{\\sum_{i=1}^{n} (X_i - \\bar{X})^2}, \\quad Z = r_1 \\sqrt{n}",
  poker: "X^2 = \\sum_{j=1}^{3} \\frac{(F_j - n \\cdot p_j)^2}{n \\cdot p_j} \\sim \\chi^2(2)"
};

export const TestResultsList: React.FC<TestResultsListProps> = ({ tests, t }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!tests) return;
    const initialExpanded: Record<string, boolean> = {};
    tests.forEach((test) => {
      if (test.passed === false) {
        initialExpanded[test.id] = true;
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
    tests.forEach((test) => {
      all[test.id] = true;
    });
    setExpanded(all);
  };

  const collapseAll = () => {
    setExpanded({});
  };

  const formatSummaryMetric = (metric: string) => {
    return metric
      .replace("Kritis:", `${t.metricCritical}:`)
      .replace("Critical:", `${t.metricCritical}:`)
      .replace("Gagal (Prasyarat Proporsi Gagal)", t.metricPreconditionFailed);
  };

  if (!tests || tests.length === 0) {
    return (
      <div className="px-6 py-8 sm:px-8 text-center" style={{ color: "var(--ink-faint)" }}>
        <p className="text-xs">{t.testsEmpty}</p>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 sm:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-4.5 gap-3">
        <div>
          <h3 className="text-[15px] font-semibold mb-1" style={{ color: "var(--ink)" }}>
            {t.testsHeaderTitle}
          </h3>
          <p className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
            {t.testsHeaderSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={expandAll}
            className="px-2.5 py-1 rounded border text-xs font-medium cursor-pointer transition-all hover:bg-[var(--bg-subtle)] active:scale-95 active:font-bold hover:underline"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--accent)",
              background: "transparent"
            }}
          >
            {t.testsOpenAll}
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="px-2.5 py-1 rounded border text-xs font-medium cursor-pointer transition-all hover:bg-[var(--bg-subtle)] active:scale-95 active:font-bold hover:underline"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)",
              background: "transparent"
            }}
          >
            {t.testsCloseAll}
          </button>
        </div>
      </div>

      {/* Test List Container */}
      <div className="border rounded-md overflow-hidden" style={{ borderColor: "var(--line)" }}>
        {tests.map((test) => {
          const isExpanded = !!expanded[test.id];
          const isPassed = test.passed === true;
          const testKey = test.id === "chi-square" ? "chisquare" : test.id;
          const meta = t.testMeta[testKey] || t.testMeta[test.id];

          const testName = meta?.name || test.name;
          const testDesc = meta?.description || test.description;
          const testNullHypo = meta?.nullHypothesis || test.nullHypothesis;
          const testCriteria = meta?.thresholdCriteria || test.thresholdCriteria;

          return (
            <div
              key={test.id}
              className="border-b transition-colors"
              style={{ borderColor: "var(--line)" }}
            >
              {/* Header Row */}
              <div
                onClick={() => toggleExpand(test.id)}
                className="grid items-center gap-3.5 px-4.5 py-3.5 cursor-pointer select-none transition-colors"
                style={{
                  gridTemplateColumns: "22px 1fr 240px 18px",
                  background: isExpanded ? "var(--bg-subtle)" : "transparent"
                }}
              >
                {/* Pass/Fail Check Icon */}
                <div
                  className="w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: isPassed ? "var(--pass-tint)" : "var(--fail-tint)",
                    color: isPassed ? "var(--pass)" : "var(--fail)"
                  }}
                >
                  {isPassed ? (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  )}
                </div>

                <div>
                  <div className="text-sm font-medium" style={{ color: "var(--ink)" }}>
                    {testName}
                  </div>
                  <div className="text-xs leading-normal mt-0.5 max-w-xl" style={{ color: "var(--ink-faint)" }}>
                    {testDesc}
                  </div>
                </div>

                <div className="text-[12.5px] text-right tnum" style={{ color: "var(--ink-soft)" }}>
                  {formatSummaryMetric(test.summaryMetric)}
                </div>

                <svg
                  className="transition-transform duration-200"
                  style={{
                    color: "var(--ink-faint)",
                    transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)"
                  }}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>

              {/* Expanded Body */}
              {isExpanded && (
                <div
                  className="px-6 py-5 sm:pl-14 sm:pr-8 grid grid-cols-1 md:grid-cols-2 gap-7 border-t"
                  style={{ borderColor: "var(--line)", background: "var(--bg-subtle)" }}
                >
                  {/* Left: Formula & Criteria */}
                  <div className="border-l-2 pl-4 space-y-3" style={{ borderColor: "var(--line-strong)" }}>
                    <div>
                      <div className="text-[11.5px] font-medium mb-1.5" style={{ color: "var(--ink-faint)" }}>
                        {t.testHypothesisHeader}
                      </div>
                      <p className="text-[13px] leading-relaxed mb-2" style={{ color: "var(--ink-soft)" }}>
                        {testNullHypo}
                      </p>
                      <div className="text-xs font-mono" style={{ color: "var(--ink)" }}>
                        {testCriteria}
                      </div>
                    </div>

                    {(TEST_FORMULAS[test.id] || TEST_FORMULAS[testKey]) && (
                      <div className="pt-2 border-t" style={{ borderColor: "var(--line)" }}>
                        <div className="text-[11.5px] font-medium mb-1.5" style={{ color: "var(--ink-faint)" }}>
                          {t.testFormulaHeader}
                        </div>
                        <div className="overflow-x-auto py-1">
                          <MathFormula math={TEST_FORMULAS[test.id] || TEST_FORMULAS[testKey]} />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: Narrative, Details & Chart */}
                  <div className="space-y-4">
                    <div>
                      <div className="text-[11.5px] font-medium mb-2" style={{ color: "var(--ink-faint)" }}>
                        {t.testMetricsHeader}
                      </div>
                      <div className="space-y-1.5 text-xs">
                        {Object.entries(test.details).map(([key, val]) => {
                          const localizedKey = t.detailsKeyMap[key] || key;
                          let localizedVal: React.ReactNode =
                            typeof val === "number" ? val.toLocaleString() : val;
                          if (typeof val === "string") {
                            if (t.decisionValueMap[val]) {
                              localizedVal = t.decisionValueMap[val];
                            } else if (val.includes("(Teori:")) {
                              localizedVal = val.replace(
                                "(Teori:",
                                t.chartExpectedCombo === "Ekspektasi Teoretis" ? "(Teori:" : "(Expected:"
                              );
                            }
                          }

                          return (
                            <div
                              key={key}
                              className="flex justify-between border-b pb-1 gap-2"
                              style={{ borderColor: "var(--line)" }}
                            >
                              <span style={{ color: "var(--ink-soft)" }}>{localizedKey}:</span>
                              <span className="font-mono tnum font-medium text-right" style={{ color: "var(--ink)" }}>
                                {localizedVal}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Chart if available */}
                    {test.chartType && test.chartData && (
                      <div className="pt-2">
                        <div className="text-[11.5px] font-medium mb-1.5" style={{ color: "var(--ink-faint)" }}>
                          {t.testChartHeader}
                        </div>
                        <StatChart type={test.chartType} data={test.chartData} t={t} />
                      </div>
                    )}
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
