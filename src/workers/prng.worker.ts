import { createGenerator, PRNGAlgorithm, LCGParams, ALGORITHM_METADATA } from "../lib/prng/algorithms";
import { runCompleteStatisticalAudit, StatisticalAuditSummary } from "../lib/stats/tests";

export interface WorkerGenerateRequest {
  type: "GENERATE_AND_AUDIT";
  algorithm: PRNGAlgorithm;
  seed: number;
  count: number;
  lcgParams?: LCGParams;
  msDigits?: number;
}

export interface WorkerAuditRequest {
  type: "AUDIT_RAW_DATA";
  rawNumbers: number[];
  modulus: number;
}

export type WorkerInMessage = WorkerGenerateRequest | WorkerAuditRequest;

export interface WorkerProgressMessage {
  type: "PROGRESS";
  stage: string;
  progress: number;
}

export interface WorkerCompleteMessage {
  type: "COMPLETE";
  algorithm?: PRNGAlgorithm;
  seed?: number;
  count: number;
  modulus: number;
  numbers: number[];
  auditSummary: StatisticalAuditSummary;
}

export interface WorkerErrorMessage {
  type: "ERROR";
  message: string;
}

export type WorkerOutMessage =
  | WorkerProgressMessage
  | WorkerCompleteMessage
  | WorkerErrorMessage;

self.onmessage = (e: MessageEvent<WorkerInMessage>) => {
  const t0 = performance.now();
  const data = e.data;

  try {
    if (data.type === "GENERATE_AND_AUDIT") {
      const { algorithm, seed, count, lcgParams, msDigits } = data;
      self.postMessage({
        type: "PROGRESS",
        stage: "Menghasilkan deret pseudo-acak...",
        progress: 20
      } as WorkerProgressMessage);

      const generator = createGenerator(algorithm, seed, { lcgParams, msDigits });
      const meta = ALGORITHM_METADATA[algorithm];
      let modulus = meta?.defaultModulus || 4294967296;
      if (algorithm === "lcg" && lcgParams) {
        modulus = lcgParams.m;
      }

      const numbers: number[] = new Array(count);
      for (let i = 0; i < count; i++) {
        const nextVal = generator.next().value;
        numbers[i] = typeof nextVal === "number" ? nextVal : 0;
      }

      self.postMessage({
        type: "PROGRESS",
        stage: "Menjalankan suite uji statistik NIST...",
        progress: 60
      } as WorkerProgressMessage);

      const tGen = performance.now();
      const audit = runCompleteStatisticalAudit(numbers, modulus, tGen - t0);

      const tTotal = performance.now() - t0;
      audit.durationMs = Number(tTotal.toFixed(2));

      self.postMessage({
        type: "PROGRESS",
        stage: "Finalisasi kalkulasi visual...",
        progress: 95
      } as WorkerProgressMessage);

      self.postMessage({
        type: "COMPLETE",
        algorithm,
        seed,
        count,
        modulus,
        numbers,
        auditSummary: audit
      } as WorkerCompleteMessage);
    } else if (data.type === "AUDIT_RAW_DATA") {
      const { rawNumbers, modulus } = data;
      self.postMessage({
        type: "PROGRESS",
        stage: "Memproses dataset eksternal...",
        progress: 40
      } as WorkerProgressMessage);

      const audit = runCompleteStatisticalAudit(rawNumbers, modulus, performance.now() - t0);
      audit.durationMs = Number((performance.now() - t0).toFixed(2));

      self.postMessage({
        type: "COMPLETE",
        count: rawNumbers.length,
        modulus,
        numbers: rawNumbers,
        auditSummary: audit
      } as WorkerCompleteMessage);
    }
  } catch (err: any) {
    self.postMessage({
      type: "ERROR",
      message: err?.message || "Terjadi kesalahan internal saat komputasi worker."
    } as WorkerErrorMessage);
  }
};
