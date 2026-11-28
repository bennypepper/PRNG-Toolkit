/**
 * Smart numeric dataset parser for uploaded CSV/TXT files.
 * Handles single-column lists, comma-separated streams, and re-imported
 * PRNG Toolkit CSV exports (recognizing Raw_Value / Normalized_Value columns).
 */

export interface ParsedDatasetResult {
  numbers: number[];
  modulus: number;
  skippedNegativeCount: number;
  detectedColumn?: string;
}

export type DatasetParseErrorCode =
  | "empty"
  | "fileTooLarge"
  | "tooFewSamples"
  | "negativeValues";

export class DatasetParseError extends Error {
  code: DatasetParseErrorCode;
  constructor(code: DatasetParseErrorCode, message: string) {
    super(message);
    this.name = "DatasetParseError";
    this.code = code;
  }
}

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_UPLOAD_SAMPLES = 200000;

export function inferModulus(numbers: number[]): number {
  let maxVal = -Infinity;
  let hasFractional = false;

  for (let i = 0; i < numbers.length; i++) {
    const v = numbers[i];
    if (v > maxVal) maxVal = v;
    if (!hasFractional && !Number.isInteger(v)) hasFractional = true;
  }

  if (maxVal <= 1 && (hasFractional || maxVal < 1)) {
    return 1;
  }
  if (maxVal <= 0) {
    return 1;
  }
  const bits = Math.max(1, Math.ceil(Math.log2(maxVal + 1)));
  return Math.pow(2, bits);
}

/**
 * Parse 2D string rows (e.g., from PapaParse) into a clean numeric array and modulus.
 */
export function parseNumericRows(rows: string[][]): ParsedDatasetResult {
  if (!rows || rows.length === 0) {
    throw new DatasetParseError("empty", "Dataset file is empty.");
  }

  // Detect if first row is a structured header with a recognizable value column
  const firstRow = rows[0].map((c) => c.trim().toLowerCase());
  const rawIdx = firstRow.findIndex(
    (h) => h === "raw_value" || h === "nilai_mentah" || h === "value" || h === "x"
  );
  const normIdx = firstRow.findIndex(
    (h) => h === "normalized_value" || h === "normalisasi" || h === "normalized" || h === "u"
  );

  const preferredCol = rawIdx >= 0 ? rawIdx : normIdx >= 0 ? normIdx : -1;
  const detectedColumn = preferredCol >= 0 ? rows[0][preferredCol].trim() : undefined;

  const numbers: number[] = [];
  let skippedNegativeCount = 0;

  if (preferredCol >= 0) {
    for (let r = 1; r < rows.length && numbers.length < MAX_UPLOAD_SAMPLES; r++) {
      const cell = rows[r]?.[preferredCol];
      if (cell === undefined) continue;
      const cleaned = cell.trim();
      if (cleaned === "") continue;
      const num = Number(cleaned);
      if (!Number.isFinite(num)) continue;
      if (num < 0) {
        skippedNegativeCount++;
        continue;
      }
      numbers.push(num);
    }
  } else {
    for (let r = 0; r < rows.length && numbers.length < MAX_UPLOAD_SAMPLES; r++) {
      const row = rows[r];
      if (!row) continue;
      for (let c = 0; c < row.length && numbers.length < MAX_UPLOAD_SAMPLES; c++) {
        const cleaned = row[c].trim();
        if (cleaned === "") continue;
        const num = Number(cleaned);
        if (!Number.isFinite(num)) continue;
        if (num < 0) {
          skippedNegativeCount++;
          continue;
        }
        numbers.push(num);
      }
    }
  }

  if (numbers.length === 0 && skippedNegativeCount > 0) {
    throw new DatasetParseError("negativeValues", "Dataset contains only negative numbers.");
  }

  if (numbers.length < 100) {
    throw new DatasetParseError(
      "tooFewSamples",
      "Dataset must contain at least 100 valid non-negative numbers."
    );
  }

  const modulus = inferModulus(numbers);
  return { numbers, modulus, skippedNegativeCount, detectedColumn };
}
