"use client";

import React from "react";

export type ActiveTab = "generator" | "duel" | "education";

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center space-x-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 font-mono font-bold text-sm">
            PRNG
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold tracking-tight text-white text-base">
                PRNG Toolkit
              </span>
              <span className="rounded bg-blue-500/10 px-2 py-0.5 text-xs font-mono text-blue-400 border border-blue-500/20">
                v2.0
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Simulasi &amp; Audit Statistik Keacakan Komputasi (NIST SP 800-22)
            </p>
          </div>
        </div>

        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={() => onTabChange("generator")}
            className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
              activeTab === "generator"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Generator &amp; Audit
          </button>
          <button
            onClick={() => onTabChange("duel")}
            className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
              activeTab === "duel"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Komparasi Duel
          </button>
          <button
            onClick={() => onTabChange("education")}
            className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
              activeTab === "education"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Teori &amp; Edukasi
          </button>
        </nav>
      </div>
    </header>
  );
};
