"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarController,
  LineController,
  ScatterController
} from "chart.js";
import {
  HistogramChartData,
  PokerChartData,
  ScatterChartData,
  TestChartData
} from "../lib/stats/tests";
import { Translations } from "../lib/i18n/translations";

Chart.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarController,
  LineController,
  ScatterController
);

interface StatChartProps {
  type: "histogram" | "poker-distribution" | "scatter";
  data: TestChartData;
  t?: Translations;
}

export const StatChart: React.FC<StatChartProps> = ({ type, data, t }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);
  const [themeVersion, setThemeVersion] = useState<number>(0);

  // React to light/dark theme class toggles on <html>
  useEffect(() => {
    if (typeof document === "undefined") return;
    const observer = new MutationObserver(() => {
      setThemeVersion((v) => v + 1);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !data) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
      chartInstanceRef.current = null;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = document.documentElement.classList.contains("dark");
    const legendColor = isDark ? "#CBD5E1" : "#334155";
    const tickColor = isDark ? "#9BA1A8" : "#5B6066";
    const gridColor = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(22, 24, 26, 0.08)";
    const tooltipBg = isDark ? "#15171A" : "#16181A";
    const tooltipBorder = isDark ? "rgba(255, 255, 255, 0.17)" : "#334155";

    const barAccentBg = isDark ? "rgba(127, 168, 219, 0.78)" : "rgba(31, 58, 95, 0.78)";
    const barAccentBorder = isDark ? "#7FA8DB" : "#1F3A5F";
    const barPassBg = isDark ? "rgba(99, 192, 140, 0.75)" : "rgba(30, 123, 77, 0.75)";
    const barPassBorder = isDark ? "#63C08C" : "#1E7B4D";
    const expectedBg = isDark ? "rgba(155, 161, 168, 0.25)" : "rgba(91, 96, 102, 0.22)";
    const expectedBorder = isDark ? "#9BA1A8" : "#5B6066";

    if (type === "histogram") {
      const hist = data as HistogramChartData;
      chartInstanceRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels: hist.labels,
          datasets: [
            {
              label: t?.chartObservedFreq || "Observed Frequency",
              data: hist.observed,
              backgroundColor: barAccentBg,
              borderColor: barAccentBorder,
              borderWidth: 1,
              borderRadius: 3
            },
            {
              label: t?.chartExpectedFreq || "Theoretical Expected Frequency",
              data: hist.expected,
              backgroundColor: expectedBg,
              borderColor: expectedBorder,
              borderWidth: 1,
              borderRadius: 3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: legendColor, font: { size: 11 } }
            },
            tooltip: {
              backgroundColor: tooltipBg,
              borderColor: tooltipBorder,
              borderWidth: 1
            }
          },
          scales: {
            x: {
              grid: { color: gridColor },
              ticks: { color: tickColor, font: { size: 10 } }
            },
            y: {
              grid: { color: gridColor },
              ticks: { color: tickColor, font: { size: 10 } }
            }
          }
        }
      });
    } else if (type === "poker-distribution") {
      const poker = data as PokerChartData;
      const labels = t
        ? [t.pokerCategoryAllDiff, t.pokerCategoryOnePair, t.pokerCategoryThreeKind]
        : ["All Distinct (72%)", "One Pair (27%)", "Three of a Kind (1%)"];

      chartInstanceRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: t?.chartObservedCombo || "Observed Combinations",
              data: poker.observed,
              backgroundColor: barPassBg,
              borderColor: barPassBorder,
              borderWidth: 1,
              borderRadius: 3
            },
            {
              label: t?.chartExpectedCombo || "Theoretical Expectation",
              data: poker.expected,
              backgroundColor: expectedBg,
              borderColor: expectedBorder,
              borderWidth: 1,
              borderRadius: 3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: legendColor, font: { size: 11 } }
            },
            tooltip: {
              backgroundColor: tooltipBg,
              borderColor: tooltipBorder,
              borderWidth: 1
            }
          },
          scales: {
            x: {
              grid: { color: gridColor },
              ticks: { color: tickColor, font: { size: 10 }, maxRotation: 20 }
            },
            y: {
              grid: { color: gridColor },
              ticks: { color: tickColor, font: { size: 10 } }
            }
          }
        }
      });
    } else if (type === "scatter") {
      const scatter = data as ScatterChartData;
      chartInstanceRef.current = new Chart(ctx, {
        type: "scatter",
        data: {
          datasets: [
            {
              label: t?.chartScatterDataset || "Consecutive Pairs (Xi, Xi+1)",
              data: scatter.points,
              backgroundColor: isDark
                ? "rgba(127, 168, 219, 0.55)"
                : "rgba(31, 58, 95, 0.55)",
              borderColor: "transparent",
              pointRadius: 2,
              pointHoverRadius: 3.5
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: {
            legend: {
              labels: { color: legendColor, font: { size: 11 } }
            },
            tooltip: {
              backgroundColor: tooltipBg,
              borderColor: tooltipBorder,
              borderWidth: 1
            }
          },
          scales: {
            x: {
              type: "linear",
              min: 0,
              max: 1,
              title: {
                display: true,
                text: t?.chartLagX || "Xi (Normalized)",
                color: tickColor,
                font: { size: 10 }
              },
              grid: { color: gridColor },
              ticks: { color: tickColor, font: { size: 10 } }
            },
            y: {
              type: "linear",
              min: 0,
              max: 1,
              title: {
                display: true,
                text: t?.chartLagY || "Xi+1 (Normalized)",
                color: tickColor,
                font: { size: 10 }
              },
              grid: { color: gridColor },
              ticks: { color: tickColor, font: { size: 10 } }
            }
          }
        }
      });
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [type, data, t, themeVersion]);

  return (
    <div className="w-full h-56 relative my-2">
      <canvas ref={canvasRef} />
    </div>
  );
};
