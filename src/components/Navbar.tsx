"use client";

import React, { useEffect, useState } from "react";

export type ActiveTab = "generator" | "duel" | "education";

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const [isDark, setIsDark] = useState<boolean>(true);

  useEffect(() => {
    // Check initial dark mode from documentElement
    if (typeof document !== "undefined") {
      const hasDark = document.documentElement.classList.contains("dark");
      setIsDark(hasDark);
    }
  }, []);

  const toggleTheme = () => {
    if (typeof document !== "undefined") {
      const next = !isDark;
      setIsDark(next);
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  return (
    <header className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: "var(--line)" }}>
      <div className="flex items-baseline gap-2.5">
        <span className="serif text-lg font-semibold italic" style={{ color: "var(--ink)" }}>
          PRNG Toolkit
        </span>
        <span className="text-[11.5px]" style={{ color: "var(--ink-faint)" }}>
          v2.0
        </span>
        <span
          className="text-xs ml-3.5 pl-3.5 border-l hidden sm:inline-block"
          style={{ color: "var(--ink-faint)", borderColor: "var(--line-strong)" }}
        >
          NIST SP 800-22 statistical audit
        </span>
      </div>

      <div className="flex items-center gap-6 sm:gap-7">
        <nav className="flex items-center gap-6 sm:gap-7 text-[13.5px]">
          <button
            onClick={() => onTabChange("generator")}
            className="pb-1 border-b-[1.5px] transition-colors cursor-pointer bg-transparent"
            style={{
              color: activeTab === "generator" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: activeTab === "generator" ? "var(--accent)" : "transparent",
              fontWeight: activeTab === "generator" ? 500 : 400
            }}
          >
            Generator &amp; Audit
          </button>
          <button
            onClick={() => onTabChange("duel")}
            className="pb-1 border-b-[1.5px] transition-colors cursor-pointer bg-transparent"
            style={{
              color: activeTab === "duel" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: activeTab === "duel" ? "var(--accent)" : "transparent",
              fontWeight: activeTab === "duel" ? 500 : 400
            }}
          >
            Komparasi Duel
          </button>
          <button
            onClick={() => onTabChange("education")}
            className="pb-1 border-b-[1.5px] transition-colors cursor-pointer bg-transparent"
            style={{
              color: activeTab === "education" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: activeTab === "education" ? "var(--accent)" : "transparent",
              fontWeight: activeTab === "education" ? 500 : 400
            }}
          >
            Teori &amp; Edukasi
          </button>
        </nav>

        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="w-[38px] h-[38px] rounded-full flex items-center justify-center border transition-colors cursor-pointer ml-2 bg-transparent"
          style={{ borderColor: "var(--line-strong)", color: "var(--ink-soft)" }}
        >
          {isDark ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8L6 18M18 6l1.8-1.8" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};
