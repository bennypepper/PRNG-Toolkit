"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathFormulaProps {
  math: string;
  inline?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  math,
  inline = false,
  className = ""
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: !inline,
        throwOnError: false
      });
    } catch {
      return math;
    }
  }, [math, inline]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
