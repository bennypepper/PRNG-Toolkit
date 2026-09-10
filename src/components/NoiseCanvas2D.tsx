"use client";

import React, { useEffect, useRef, useState } from "react";

interface NoiseCanvas2DProps {
  numbers: number[] | null;
  modulus: number;
  algorithmName: string;
}

export const NoiseCanvas2D: React.FC<NoiseCanvas2DProps> = ({
  numbers,
  modulus,
  algorithmName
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
      // Empty placeholder
      for (let i = 0; i < totalPixels * 4; i += 4) {
        data[i] = 17;
        data[i + 1] = 18;
        data[i + 2] = 20;
        data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
      return;
    }

    const numLen = numbers.length;
    const isFloat = modulus === 1;

    if (renderMode === "grayscale") {
      for (let i = 0; i < totalPixels; i++) {
        const val = numbers[i % numLen];
        const norm = isFloat ? val : val / modulus;
        const gray = Math.floor(Math.max(0, Math.min(1, norm)) * 255);
        const idx = i * 4;
        data[idx] = gray;
        data[idx + 1] = gray;
        data[idx + 2] = gray;
        data[idx + 3] = 255;
      }
    } else {
      let numIdx = 0;
      let bitOffset = 0;
      let currentWord = numbers[0];

      for (let i = 0; i < totalPixels; i++) {
        if (bitOffset >= 32) {
          bitOffset = 0;
          numIdx = (numIdx + 1) % numLen;
          currentWord = numbers[numIdx];
        }

        const bit = (currentWord >>> bitOffset) & 1;
        bitOffset++;

        const gray = bit === 1 ? 240 : 15;
        const idx = i * 4;
        data[idx] = gray;
        data[idx + 1] = gray;
        data[idx + 2] = gray;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }, [numbers, modulus, renderMode, resolution]);

  return (
    <div>
      <div className="flex justify-between items-baseline mb-3.5">
        <div>
          <h3 className="text-[15px] font-semibold mb-1" style={{ color: "var(--ink)" }}>
            Visualisasi noise bitmap 2D
          </h3>
          <p className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
            {renderMode === "grayscale" ? "Grayscale" : "Biner (Bitstream)"} · {resolution}×{resolution} — pemetaan kerapatan bit untuk mendeteksi artefak visual.
          </p>
        </div>

        <div className="flex gap-2 text-xs">
          <button
            onClick={() => setRenderMode(renderMode === "grayscale" ? "binary" : "grayscale")}
            className="border px-2 py-0.5 rounded cursor-pointer transition-colors bg-transparent"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)"
            }}
          >
            {renderMode === "grayscale" ? "Mode: Biner" : "Mode: Grayscale"}
          </button>
          <button
            onClick={() => setResolution(resolution === 256 ? 512 : 256)}
            className="border px-2 py-0.5 rounded cursor-pointer transition-colors bg-transparent"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)"
            }}
          >
            {resolution === 256 ? "512px" : "256px"}
          </button>
        </div>
      </div>

      <div
        className="w-full aspect-square rounded overflow-hidden relative shadow-inner flex items-center justify-center"
        style={{ background: "var(--canvas)" }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          style={{ imageRendering: "pixelated" }}
        />
      </div>

      <p className="text-[13px] leading-relaxed mt-3.5" style={{ color: "var(--ink-soft)" }}>
        Generator berkualitas seperti <i className="serif" style={{ color: "var(--ink)" }}>MT19937</i> menghasilkan tekstur statis murni tanpa pola teratur. Generator yang cacat, seperti <i className="serif" style={{ color: "var(--ink)" }}>RANDU</i> atau <i className="serif" style={{ color: "var(--ink)" }}>Middle-Square</i>, akan menampilkan garis diagonal atau blok statis beku.
      </p>
    </div>
  );
};
