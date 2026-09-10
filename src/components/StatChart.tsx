"use client";

import React, { useEffect, useRef } from "react";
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
  LineController
} from "chart.js";
import { Translations } from "../lib/i18n/translations";

// Register Chart.js components once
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
  LineController
);

interface StatChartProps {
  type: "histogram" | "poker-distribution" | "scatter";
  data: any;
  t?: Translations;
}

export const StatChart: React.FC<StatChartProps> = ({ type, data, t }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !data) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (type === "histogram") {
      // Chi-Square 10-bin histogram
      const bins = data.bins || [];
      const labels = bins.length > 0
        ? bins.map((b: any) => b.interval || `Bin ${b.bin}`)
        : (data.labels || []);
      const observed = bins.length > 0 ? bins.map((b: any) => b.observed || 0) : (data.observed || []);
      const expected = bins.length > 0 ? bins.map((b: any) => b.expected || 0) : (data.expected || []);

      chartInstanceRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: t?.chartObservedFreq || "Observed Frequency",
              data: observed,
              backgroundColor: "rgba(59, 130, 246, 0.75)",
              borderColor: "rgb(59, 130, 246)",
              borderWidth: 1,
              borderRadius: 4
            },
            {
              label: t?.chartExpectedFreq || "Theoretical Expected Frequency",
              data: expected,
              backgroundColor: "rgba(148, 163, 184, 0.25)",
              borderColor: "rgb(148, 163, 184)",
              borderWidth: 1,
              borderRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: "#cbd5e1", font: { size: 11 } }
            },
            tooltip: {
              backgroundColor: "#0f172a",
              borderColor: "#334155",
              borderWidth: 1
            }
          },
          scales: {
            x: {
              grid: { color: "rgba(51, 65, 85, 0.3)" },
              ticks: { color: "#94a3b8", font: { size: 10 } }
            },
            y: {
              grid: { color: "rgba(51, 65, 85, 0.3)" },
              ticks: { color: "#94a3b8", font: { size: 10 } }
            }
          }
        }
      });
    } else if (type === "poker-distribution") {
      // Poker hand distribution
      let labels = data.categories || (data.hands ? data.hands.map((h: any) => h.category) : []);
      if (t) {
        labels = [t.pokerCategoryAllDiff, t.pokerCategoryOnePair, t.pokerCategoryThreeKind];
      }
      const observed = data.observed || (data.hands ? data.hands.map((h: any) => h.observed) : []);
      const expected = data.expected || (data.hands ? data.hands.map((h: any) => h.expected) : []);

      chartInstanceRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: t?.chartObservedCombo || "Observed Combinations",
              data: observed,
              backgroundColor: "rgba(16, 185, 129, 0.75)",
              borderColor: "rgb(16, 185, 129)",
              borderWidth: 1,
              borderRadius: 4
            },
            {
              label: t?.chartExpectedCombo || "Theoretical Expectation",
              data: expected,
              backgroundColor: "rgba(148, 163, 184, 0.25)",
              borderColor: "rgb(148, 163, 184)",
              borderWidth: 1,
              borderRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: "#cbd5e1", font: { size: 11 } }
            },
            tooltip: {
              backgroundColor: "#0f172a",
              borderColor: "#334155",
              borderWidth: 1
            }
          },
          scales: {
            x: {
              grid: { color: "rgba(51, 65, 85, 0.3)" },
              ticks: { color: "#94a3b8", font: { size: 9 }, maxRotation: 30 }
            },
            y: {
              grid: { color: "rgba(51, 65, 85, 0.3)" },
              ticks: { color: "#94a3b8", font: { size: 10 } }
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
  }, [type, data, t]);

  return (
    <div className="w-full h-56 relative my-2">
      <canvas ref={canvasRef} />
    </div>
  );
};
