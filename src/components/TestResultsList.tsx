"use client";

import React, { useState } from "react";
import { TestResult } from "../lib/stats/tests";
import { MathFormula } from "./MathFormula";
import { StatChart } from "./StatChart";
import { Translations } from "../lib/i18n/translations";

interface TestResultsListProps {
  tests: TestResult[] | null;
  t: Translations;
}

const TEST_FORMULAS: Record<string, string> = {
  monobit:
    "s_{obs} = \\frac{|S_n|}{\\sqrt{n}}, \\quad P\\text{-value} = \\operatorname{erfc}\\left(\\frac{s_{obs}}{\\sqrt{2}}\\right)",
  blockFrequency:
    "\\chi^2_{obs} = 4M \\sum_{i=1}^{N} \\left(\\pi_i - \\frac{1}{2}\\right)^2, \\quad P\\text{-value} = \\operatorname{igamc}\\left(\\frac{N}{2}, \\frac{\\chi^2_{obs}}{2}\\right)",
  runs:
    "P\\text{-value} = \\operatorname{erfc}\\left(\\frac{|V_n - 2n\\pi(1-\\pi)|}{2\\sqrt{2n}\\,\\pi(1-\\pi)}\\right)",
  cusum:
    "z = \\max_{1 \\le k \\le n} \\left|\\sum_{i=1}^{k} (2\\epsilon_i - 1)\\right|, \\quad S_0 = 0",
  chisquare:
    "\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2(k-1)",
  autocorrelation:
    "r_1 = \\frac{\\sum_{i=1}^{n-1} (X_i - \\bar{X})(X_{i+1} - \\bar{X})}{\\sum_{i=1}^{n} (X_i - \\bar{X})^2}, \\quad Z = r_1 \\sqrt{n}",
  poker:
    "\\chi^2 = \\sum_{j=1}^{3} \\frac{(O_j - n \\cdot p_j)^2}{n \\cdot p_j} \\sim \\chi^2(2)"
};

export const TestResultsList: React.FC<TestResultsListProps> = ({ tests, t }) => {
  const [expandedOverrides, setExpandedOverrides] = useState<Record<string, boolean>>({});

  const isTestExpanded = (test: TestResult): boolean => {
    if (test.id in expandedOverrides) return expandedOverrides[test.id];
    return test.passed === false;
  };

  const toggleExpand = (test: TestResult) => {
    setExpandedOverrides((prev) => {
      const current = test.id in prev ? prev[test.id] : test.passed === false;
      return { ...prev, [test.id]: !current };
    });
  };

  const expandAll = () => {
    if (!tests) return;
    const all: Record<string, boolean> = {};
    tests.forEach((test) => {
      all[test.id] = true;
    });
    setExpandedOverrides(all);
  };

  const collapseAll = () => {
    if (!tests) return;
    const none: Record<string, boolean> = {};
    tests.forEach((test) => {
      none[test.id] = false;
    });
    setExpandedOverrides(none);
  };

  if (!tests || tests.length === 0) {
    return (
      <div className="px-6 py-8 sm:px-8 text-center" style={{ color: "var(--ink-faint)" }}>
        <p className="text-xs">{t.testsEmpty}</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-7 sm:px-8 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-4 gap-3">
        <div>
          <h3 className="text-[15px] font-semibold mb-1" style={{ color: "var(--ink)" }}>
            {t.testsHeaderTitle}
          </h3>
          <p className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
            {t.testsHeaderSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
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
        {tests.map((test, idx) => {
          const isExpanded = isTestExpanded(test);
          const isPassed = test.passed === true;
          const isNa = test.passed === "N/A";
          const isLast = idx === tests.length - 1;
          const meta = t.testMeta[test.id];

          const testName = meta?.name || test.id;
          const testDesc = meta?.description || "";
          const testNullHypo = meta?.nullHypothesis || "";
          const testCriteria = meta?.thresholdCriteria || "";
          const summaryText = t.formatSummaryMetric(test.summaryData);
          const decisionText = t.decisionMap[test.decisionKey] || test.decisionKey;

          const statusBg = isNa
            ? "var(--bg-subtle)"
            : isPassed
            ? "var(--pass-tint)"
            : "var(--fail-tint)";
          const statusColor = isNa
            ? "var(--ink-faint)"
            : isPassed
            ? "var(--pass)"
            : "var(--fail)";

          return (
            <div
              key={test.id}
              className="transition-colors"
              style={{ borderBottom: isLast ? "none" : "1px solid var(--line)" }}
            >
              {/* Accessible Accordion Header Row */}
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleExpand(test)}
                className="w-full text-left grid grid-cols-[20px_1fr_16px] sm:grid-cols-[22px_1fr_auto_18px] items-center gap-3 px-4 py-3.5 cursor-pointer select-none transition-colors hover:bg-[var(--bg-subtle)]"
                style={{
                  background: isExpanded ? "var(--bg-subtle)" : "transparent"
                }}
              >
                {/* Pass/Fail/NA Icon */}
                <span
                  className="w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0"
                  style={{ background: statusBg, color: statusColor }}
                  aria-label={
                    isNa ? t.testNaLabel : isPassed ? t.testPassedLabel : t.testFailedLabel
                  }
                >
                  {isNa ? (
                    <span className="text-[9px] font-bold leading-none">-</span>
                  ) : isPassed ? (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  )}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>
                      {testName}
                    </span>
                    <span
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
                      style={{
                        borderColor: "var(--line-strong)",
                        color: "var(--ink-faint)",
                        background: "var(--bg)"
                      }}
                    >
                      {test.suite === "nist" ? t.suiteNistBadge : t.suiteClassicalBadge}
                    </span>
                  </div>
                  <div
                    className="text-xs leading-normal mt-0.5 max-w-xl"
                    style={{ color: "var(--ink-faint)" }}
                  >
                    {testDesc}
                  </div>
                  <div
                    className="text-[12px] tnum mt-1 sm:hidden"
                    style={{ color: "var(--ink-soft)" }}
                  >
                    {summaryText}
                  </div>
                </div>

                <div
                  className="text-[12.5px] text-right tnum hidden sm:block whitespace-nowrap"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {summaryText}
                </div>

                <svg
                  className="transition-transform duration-200 shrink-0"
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
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Expanded Body */}
              {isExpanded && (
                <div
                  className="px-4 py-5 sm:pl-14 sm:pr-8 grid grid-cols-1 md:grid-cols-2 gap-7 border-t"
                  style={{ borderColor: "var(--line)", background: "var(--bg-subtle)" }}
                >
                  {/* Left: Formula & Criteria */}
                  <div
                    className="border-l-2 pl-4 space-y-3"
                    style={{ borderColor: "var(--line-strong)" }}
                  >
                    <div>
                      <div
                        className="text-[11.5px] font-medium mb-1.5"
                        style={{ color: "var(--ink-faint)" }}
                      >
                        {t.testHypothesisHeader}
                      </div>
                      <p
                        className="text-[13px] leading-relaxed mb-2"
                        style={{ color: "var(--ink-soft)" }}
                      >
                        {testNullHypo}
                      </p>
                      <div className="text-xs font-mono" style={{ color: "var(--ink)" }}>
                        {testCriteria}
                      </div>
                    </div>

                    {TEST_FORMULAS[test.id] && (
                      <div className="pt-2 border-t" style={{ borderColor: "var(--line)" }}>
                        <div
                          className="text-[11.5px] font-medium mb-1.5"
                          style={{ color: "var(--ink-faint)" }}
                        >
                          {t.testFormulaHeader}
                        </div>
                        <div className="overflow-x-auto py-1">
                          <MathFormula math={TEST_FORMULAS[test.id]} />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: Details & Chart */}
                  <div className="space-y-4">
                    <div>
                      <div
                        className="text-[11.5px] font-medium mb-2"
                        style={{ color: "var(--ink-faint)" }}
                      >
                        {t.testMetricsHeader}
                      </div>
                      <div className="space-y-1.5 text-xs">
                        {Object.entries(test.details).map(([key, val]) => {
                          const localizedKey = t.detailsKeyMap[key] || key;
                          const displayVal =
                            typeof val === "number" ? val.toLocaleString() : val;

                          return (
                            <div
                              key={key}
                              className="flex justify-between border-b pb-1 gap-2"
                              style={{ borderColor: "var(--line)" }}
                            >
                              <span style={{ color: "var(--ink-soft)" }}>{localizedKey}:</span>
                              <span
                                className="font-mono tnum font-medium text-right"
                                style={{ color: "var(--ink)" }}
                              >
                                {displayVal}
                              </span>
                            </div>
                          );
                        })}
                        <div
                          className="flex justify-between border-b pb-1 gap-2"
                          style={{ borderColor: "var(--line)" }}
                        >
                          <span style={{ color: "var(--ink-soft)" }}>{t.testDecisionLabel}:</span>
                          <span
                            className="font-mono font-medium text-right"
                            style={{ color: statusColor }}
                          >
                            {decisionText}
                          </span>
                        </div>
                      </div>
                    </div>

                    {test.chartType && test.chartData && (
                      <div className="pt-2">
                        <div
                          className="text-[11.5px] font-medium mb-1.5"
                          style={{ color: "var(--ink-faint)" }}
                        >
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
