import { describe, expect, it } from "vitest";
import { buildXlsxBytes, sanitizeSpreadsheetText } from "./xlsx";

describe("Zero-Dependency OOXML XLSX Generator", () => {
  it("generates a valid ZIP-packaged OOXML workbook with expected XML parts", () => {
    const bytes = buildXlsxBytes([
      {
        name: "PRNG_Data",
        headers: ["Index", "Raw_Value", "Normalized_Value"],
        rows: [
          [1, 1608637542, 0.37454012],
          [2, 3421126067, 0.79654299]
        ]
      },
      {
        name: "Audit_Summary",
        headers: ["Metric", "Value"],
        rows: [
          ["Algorithm", "Mersenne Twister"],
          ["Passed", true]
        ]
      }
    ]);

    // ZIP local file header magic: PK\x03\x04
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
    expect(bytes[2]).toBe(0x03);
    expect(bytes[3]).toBe(0x04);

    // Decode uncompressed XML entries inside the STORE archive
    const text = new TextDecoder().decode(bytes);
    expect(text).toContain("[Content_Types].xml");
    expect(text).toContain("xl/workbook.xml");
    expect(text).toContain("xl/worksheets/sheet1.xml");
    expect(text).toContain("xl/worksheets/sheet2.xml");
    expect(text).toContain("1608637542");
    expect(text).toContain("Mersenne Twister");
  });

  it("neutralizes spreadsheet formula injection in string cells", () => {
    expect(sanitizeSpreadsheetText("=SUM(A1:A5)")).toBe("'=SUM(A1:A5)");
    expect(sanitizeSpreadsheetText("+cmd|' /C calc'!A0")).toBe("'+cmd|' /C calc'!A0");
    expect(sanitizeSpreadsheetText("-1+1")).toBe("'-1+1");
    expect(sanitizeSpreadsheetText("@SUM(1,2)")).toBe("'@SUM(1,2)");
    expect(sanitizeSpreadsheetText("Mersenne Twister")).toBe("Mersenne Twister");
  });
});
