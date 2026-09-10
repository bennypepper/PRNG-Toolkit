"use client";

import React from "react";
import { Translations } from "../lib/i18n/translations";

interface AboutSectionProps {
  t: Translations;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  return (
    <div className="px-6 py-10 sm:px-12 max-w-5xl mx-auto space-y-10">
      {/* Title & Mission */}
      <div className="border-b pb-8" style={{ borderColor: "var(--line)" }}>
        <span
          className="text-xs font-semibold uppercase tracking-wider block mb-2"
          style={{ color: "var(--accent)" }}
        >
          {t.tabAbout}
        </span>
        <h2 className="serif text-3xl font-semibold mb-3" style={{ color: "var(--ink)" }}>
          {t.aboutTitle}
        </h2>
        <p className="text-[14px] leading-relaxed max-w-3xl" style={{ color: "var(--ink-soft)" }}>
          {t.aboutDesc}
        </p>
      </div>

      {/* Grid: Developer & Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Developer Card */}
        <div
          className="border rounded-md p-6 space-y-4"
          style={{ borderColor: "var(--line)", background: "var(--bg-subtle)" }}
        >
          <div
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--ink-faint)" }}
          >
            {t.aboutDevTitle}
          </div>
          <div>
            <h3 className="serif text-xl font-semibold" style={{ color: "var(--ink)" }}>
              {t.aboutDevName}
            </h3>
            <p className="text-xs mt-1" style={{ color: "var(--ink-soft)" }}>
              {t.aboutDevRole}
            </p>
          </div>

          <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {t.aboutBio}
          </p>

          <div
            className="pt-2 border-t flex flex-wrap gap-4 text-xs"
            style={{ borderColor: "var(--line)" }}
          >
            <a
              href="https://github.com/bennypepper/PRNG-Toolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 transition-colors hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>{t.aboutRepoLink}</span>
            </a>
            <a
              href="https://github.com/bennypepper"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium underline underline-offset-4 transition-colors hover:opacity-80"
              style={{ color: "var(--ink-soft)" }}
            >
              <span>{t.aboutProfileLink}</span>
            </a>
          </div>
        </div>

        {/* Features Card */}
        <div className="border rounded-md p-6 space-y-3" style={{ borderColor: "var(--line)" }}>
          <div
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--ink-faint)" }}
          >
            {t.aboutFeaturesTitle}
          </div>
          <ul className="space-y-2.5 text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {t.aboutFeaturesList.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ background: "var(--accent)" }}
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
