import { describe, expect, it } from "vitest";
import { DatasetParseError, inferModulus, parseNumericRows } from "./csv";

describe("CSV/TXT Dataset Parser", () => {
  it("recognizes re-imported PRNG Toolkit CSV exports without flattening Index column", () => {
    const rows: string[][] = [["Index", "Raw_Value", "Normalized_Value"]];
    for (let i = 1; i <= 150; i++) {
      rows.push([String(i), String(i * 100000), ((i * 100000) / 4294967296).toFixed(8)]);
    }

    const parsed = parseNumericRows(rows);
    expect(parsed.detectedColumn).toBe("Raw_Value");
    expect(parsed.numbers).toHaveLength(150);
    expect(parsed.numbers[0]).toBe(100000);
    expect(parsed.numbers[149]).toBe(15000000);
  });

  it("scans the full array to infer modulus (regression for 1000-row slice bug)", () => {
    const nums = new Array<number>(1200).fill(10);
    nums[1150] = 500000;
    expect(inferModulus(nums)).toBe(524288); // 2^19 > 500000
  });

  it("infers modulus = 1 for normalized [0, 1) float datasets", () => {
    const floats = Array.from({ length: 150 }, (_, i) => i / 150);
    expect(inferModulus(floats)).toBe(1);
  });

  it("rejects datasets with fewer than 100 samples or only negative values", () => {
    expect(() => parseNumericRows([["1"], ["2"]])).toThrow(DatasetParseError);
    const negRows = Array.from({ length: 120 }, () => ["-42"]);
    try {
      parseNumericRows(negRows);
      expect.fail("Expected negativeValues error");
    } catch (err) {
      expect(err).toBeInstanceOf(DatasetParseError);
      expect((err as DatasetParseError).code).toBe("negativeValues");
    }
  });
});
