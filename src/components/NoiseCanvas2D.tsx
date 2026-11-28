"use client";

import React, { useEffect, useRef, useState } from "react";
import { extractBitStream } from "../lib/stats/tests";
import { Translations } from "../lib/i18n/translations";

interface NoiseCanvas2DProps {
  numbers: number[] | null;
  modulus: number;
  t: Translations;
}

export const NoiseCanvas2D: React.FC<NoiseCanvas2DProps> = ({
  numbers,
  modulus,
  t
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [renderMode, setRenderMode] = useState<"grayscale" | "binary">("grayscale");
  const [resolution, setResolution] = useState<number>(256);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = resolution;
    const height = resolution;
    canvas.width = width;
    canvas.height = height;

    const imgData = ctx.createImageData(width, height);
    const data = imgData.data;
    const totalPixels = width * height;

    if (!numbers || numbers.length === 0) {
      for (let i = 0; i < totalPixels * 4; i += 4) {
        data[i] = 17;
        data[i + 1] = 18;
        data[i + 2] = 20;
        data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
      return;
    }

    const safeMod = modulus > 0 ? modulus : 4294967296;
    const isFloat = safeMod === 1;
    const numLen = numbers.length;

    if (renderMode === "grayscale") {
      for (let i = 0; i < totalPixels; i++) {
        const val = numbers[i % numLen];
        const norm = isFloat ? val : val / safeMod;
        const gray = Math.floor(Math.max(0, Math.min(1, norm)) * 255);
        const idx = i * 4;
        data[idx] = gray;
        data[idx + 1] = gray;
        data[idx + 2] = gray;
        data[idx + 3] = 255;
      }
    } else {
      // Only extract enough samples to cover totalPixels bits without wasted work
      const neededSamples = Math.min(numLen, Math.ceil(totalPixels / 8) + 1);
      const rawSlice = numbers.slice(0, neededSamples);
      const normSlice = new Array<number>(rawSlice.length);
      for (let i = 0; i < rawSlice.length; i++) {
        normSlice[i] = isFloat ? rawSlice[i] : rawSlice[i] / safeMod;
      }
      const { bits } = extractBitStream(rawSlice, normSlice, safeMod);
      const bitLen = bits.length;

      if (bitLen > 0) {
        for (let i = 0; i < totalPixels; i++) {
          const bit = bits[i % bitLen];
          const gray = bit === 1 ? 240 : 15;
          const idx = i * 4;
          data[idx] = gray;
          data[idx + 1] = gray;
          data[idx + 2] = gray;
          data[idx + 3] = 255;
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }, [numbers, modulus, renderMode, resolution]);

  const modeLabel = renderMode === "grayscale" ? t.noiseModeGrayscale : t.noiseModeBinary;

  return (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="flex flex-wrap justify-between items-baseline mb-3 gap-2">
          <div>
            <h3 className="text-[15px] font-semibold mb-0.5" style={{ color: "var(--ink)" }}>
              {t.noiseTitle}
            </h3>
            <p className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
              {t.noiseSubtitle(modeLabel, resolution)}
            </p>
          </div>

          <div className="flex gap-1.5 text-xs shrink-0">
            <button
              type="button"
              onClick={() => setRenderMode(renderMode === "grayscale" ? "binary" : "grayscale")}
              className="border px-2.5 py-1 rounded transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95 font-medium"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink-soft)"
              }}
            >
              {t.noiseBtnToggle(renderMode)}
            </button>
            <button
              type="button"
              onClick={() => setResolution(resolution === 256 ? 512 : 256)}
              className="border px-2.5 py-1 rounded transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95 font-mono"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink-soft)"
              }}
            >
              {resolution}px
            </button>
          </div>
        </div>

        <div
          className="w-full aspect-square rounded overflow-hidden relative shadow-inner flex items-center justify-center border"
          style={{ background: "var(--canvas)", borderColor: "var(--line)" }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ imageRendering: "pixelated" }}
          />
        </div>
      </div>

      <p className="text-[12.5px] leading-relaxed mt-3" style={{ color: "var(--ink-soft)" }}>
        {t.noiseCaption}
      </p>
    </div>
  );
};
