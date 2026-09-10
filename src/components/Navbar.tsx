"use client";

import React, { useEffect, useState } from "react";
import { Language, Translations } from "../lib/i18n/translations";

export type ActiveTab = "generator" | "duel" | "education" | "about";

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  language,
  onLanguageChange,
  t
}) => {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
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
    <header className="flex flex-wrap items-center justify-between px-6 py-4 sm:px-8 border-b transition-colors gap-4" style={{ borderColor: "var(--line)" }}>
      {/* Brand */}
      <div className="flex items-baseline gap-2.5">
        <span className="serif text-xl font-semibold italic" style={{ color: "var(--ink)" }}>
          PRNG Toolkit
        </span>
        <span className="text-[11.5px] font-mono" style={{ color: "var(--ink-faint)" }}>
          v2.0
        </span>
        <span
          className="text-xs ml-3 pl-3 border-l hidden md:inline-block"
          style={{ color: "var(--ink-faint)", borderColor: "var(--line-strong)" }}
        >
          {t.brandSub}
        </span>
      </div>

      {/* Navigation Tabs & Controls */}
      <div className="flex items-center flex-wrap gap-4 sm:gap-7">
        <nav className="flex items-center gap-5 sm:gap-7 text-[13.5px]">
          <button
            onClick={() => onTabChange("generator")}
            className="pb-1 border-b-[2px] transition-all cursor-pointer bg-transparent hover:opacity-80"
            style={{
              color: activeTab === "generator" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: activeTab === "generator" ? "var(--accent)" : "transparent",
              fontWeight: activeTab === "generator" ? 600 : 400
            }}
          >
            {t.tabGenerator}
          </button>
          <button
            onClick={() => onTabChange("duel")}
            className="pb-1 border-b-[2px] transition-all cursor-pointer bg-transparent hover:opacity-80"
            style={{
              color: activeTab === "duel" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: activeTab === "duel" ? "var(--accent)" : "transparent",
              fontWeight: activeTab === "duel" ? 600 : 400
            }}
          >
            {t.tabDuel}
          </button>
          <button
            onClick={() => onTabChange("education")}
            className="pb-1 border-b-[2px] transition-all cursor-pointer bg-transparent hover:opacity-80"
            style={{
              color: activeTab === "education" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: activeTab === "education" ? "var(--accent)" : "transparent",
              fontWeight: activeTab === "education" ? 600 : 400
            }}
          >
            {t.tabEducation}
          </button>
          <button
            onClick={() => onTabChange("about")}
            className="pb-1 border-b-[2px] transition-all cursor-pointer bg-transparent hover:opacity-80"
            style={{
              color: activeTab === "about" ? "var(--ink)" : "var(--ink-soft)",
              borderBottomColor: activeTab === "about" ? "var(--accent)" : "transparent",
              fontWeight: activeTab === "about" ? 600 : 400
            }}
          >
            {t.tabAbout}
          </button>
        </nav>

        <div className="flex items-center gap-2 border-l pl-4" style={{ borderColor: "var(--line)" }}>
          {/* Language Switcher Button */}
          <div
            className="flex items-center border rounded-md p-0.5 text-xs font-medium"
            style={{ borderColor: "var(--line-strong)", background: "var(--bg-subtle)" }}
          >
            <button
              onClick={() => onLanguageChange("id")}
              className={`px-2 py-1 rounded transition-all cursor-pointer ${
                language === "id" ? "font-bold shadow-xs" : "hover:text-[var(--ink)]"
              }`}
              style={{
                background: language === "id" ? "var(--bg)" : "transparent",
                color: language === "id" ? "var(--ink)" : "var(--ink-faint)"
              }}
            >
              ID
            </button>
            <button
              onClick={() => onLanguageChange("en")}
              className={`px-2 py-1 rounded transition-all cursor-pointer ${
                language === "en" ? "font-bold shadow-xs" : "hover:text-[var(--ink)]"
              }`}
              style={{
                background: language === "en" ? "var(--bg)" : "transparent",
                color: language === "en" ? "var(--ink)" : "var(--ink-faint)"
              }}
            >
              EN
            </button>
          </div>

          {/* GitHub Repository Link Button */}
          <a
            href="https://github.com/bennypepper/PRNG-Toolkit"
            target="_blank"
            rel="noopener noreferrer"
            title={t.navGithubTooltip}
            aria-label={t.navGithubTooltip}
            className="w-[34px] h-[34px] rounded-md flex items-center justify-center border transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95"
            style={{ borderColor: "var(--line-strong)", color: "var(--ink-soft)" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            aria-label={t.themeToggle}
            className="w-[34px] h-[34px] rounded-md flex items-center justify-center border transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95"
            style={{ borderColor: "var(--line-strong)", color: "var(--ink-soft)" }}
          >
            {isDark ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8L6 18M18 6l1.8-1.8" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
