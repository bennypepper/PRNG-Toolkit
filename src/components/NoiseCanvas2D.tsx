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
    if (!canvas || !numbers || numbers.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = resolution;
    const height = resolution;
    canvas.width = width;
    canvas.height = height;

    const imgData = ctx.createImageData(width, height);
    const data = imgData.data;
    const totalPixels = width * height;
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
      // Binary bit stream mode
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

        const gray = bit === 1 ? 255 : 0;
        const idx = i * 4;
        data[idx] = gray;
        data[idx + 1] = gray;
        data[idx + 2] = gray;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }, [numbers, modulus, renderMode, resolution]);

  if (!numbers || numbers.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg flex flex-col items-center justify-center min-h-[320px]">
        <p className="text-xs text-slate-400">
          Data visualisasi 2D noise bitmap akan muncul setelah generasi deret.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">
            Visualisasi Noise Bitmap 2D
          </h3>
          <p className="text-xs text-slate-400">
            Pemetaan kerapatan bit dan intensitas piksel untuk mendeteksi artefak visual
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setRenderMode(renderMode === "grayscale" ? "binary" : "grayscale")}
            className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-mono text-slate-300 hover:text-white"
          >
            Mode: {renderMode === "grayscale" ? "Grayscale (Nilai)" : "Biner (Bitstream)"}
          </button>
          <button
            onClick={() => setResolution(resolution === 256 ? 512 : 256)}
            className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-mono text-slate-300 hover:text-white"
          >
            {resolution}x{resolution}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-black shadow-inner">
          <canvas
            ref={canvasRef}
            className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] image-render-pixelated block"
            style={{ imageRendering: "pixelated" }}
          />
        </div>

        <div className="mt-4 w-full rounded-lg bg-slate-950/60 border border-slate-800/80 p-3 text-xs text-slate-300">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-semibold text-blue-400">Interpretasi Visual:</span>
            <span className="text-[11px] font-mono text-slate-400">{algorithmName}</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Generator acak berkualitas (seperti MT19937 dan PCG32) menghasilkan tekstur statis putih murni tanpa pola teratur.
            Generator yang cacat (seperti RANDU atau Middle-Square berulang) akan menampilkan garis-garis diagonal, pola kisi berulang, atau blok statis beku.
          </p>
        </div>
      </div>
    </div>
  );
};
