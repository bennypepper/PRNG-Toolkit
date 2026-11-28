import {
  createGenerator,
  getOperatingModulus,
  PRNGAlgorithm,
  LCGParams
} from "../lib/prng/algorithms";
import { runCompleteStatisticalAudit, StatisticalAuditSummary } from "../lib/stats/tests";

export interface WorkerGenerateRequest {
  type: "GENERATE_AND_AUDIT";
  requestId: number;
  algorithm: PRNGAlgorithm;
  seed: number;
  count: number;
  lcgParams?: LCGParams;
  msDigits?: number;
}

export interface WorkerAuditRequest {
  type: "AUDIT_RAW_DATA";
  requestId: number;
  rawNumbers: number[];
  modulus: number;
  datasetLabel?: string;
}

export type WorkerInMessage = WorkerGenerateRequest | WorkerAuditRequest;

export interface WorkerProgressMessage {
  type: "PROGRESS";
  requestId: number;
  stage: string;
  progress: number;
}

export interface WorkerCompleteMessage {
  type: "COMPLETE";
  requestId: number;
  source: "generator" | "upload";
  algorithm?: PRNGAlgorithm;
  seed?: number;
  datasetLabel?: string;
  count: number;
  modulus: number;
  numbers: number[];
  auditSummary: StatisticalAuditSummary;
}

export interface WorkerErrorMessage {
  type: "ERROR";
  requestId: number;
  message: string;
}

export type WorkerOutMessage =
  | WorkerProgressMessage
  | WorkerCompleteMessage
  | WorkerErrorMessage;

self.onmessage = (e: MessageEvent<WorkerInMessage>) => {
  const t0 = performance.now();
  const data = e.data;
  const requestId = data.requestId;

  try {
    if (data.type === "GENERATE_AND_AUDIT") {
      const { algorithm, seed, count, lcgParams, msDigits } = data;
      const safeCount = Math.max(100, Math.min(200000, Math.trunc(Number.isFinite(count) ? count : 10000)));

      self.postMessage({
        type: "PROGRESS",
        requestId,
        stage: "stageGenerating",
        progress: 20
      } as WorkerProgressMessage);

      const generator = createGenerator(algorithm, seed, { lcgParams, msDigits });
      const modulus = getOperatingModulus(algorithm, { lcgParams, msDigits });

      const numbers: number[] = new Array(safeCount);
      for (let i = 0; i < safeCount; i++) {
        const nextVal = generator.next().value;
        numbers[i] = typeof nextVal === "number" ? nextVal : 0;
      }

      self.postMessage({
        type: "PROGRESS",
        requestId,
        stage: "stageAuditing",
        progress: 60
      } as WorkerProgressMessage);

      const audit = runCompleteStatisticalAudit(numbers, modulus, 0);
      audit.durationMs = Number((performance.now() - t0).toFixed(2));

      self.postMessage({
        type: "PROGRESS",
        requestId,
        stage: "stageVisualizing",
        progress: 95
      } as WorkerProgressMessage);

      self.postMessage({
        type: "COMPLETE",
        requestId,
        source: "generator",
        algorithm,
        seed,
        count: safeCount,
        modulus,
        numbers,
        auditSummary: audit
      } as WorkerCompleteMessage);
    } else if (data.type === "AUDIT_RAW_DATA") {
      const { rawNumbers, modulus, datasetLabel } = data;
      self.postMessage({
        type: "PROGRESS",
        requestId,
        stage: "stageAuditing",
        progress: 40
      } as WorkerProgressMessage);

      const audit = runCompleteStatisticalAudit(rawNumbers, modulus, 0);
      audit.durationMs = Number((performance.now() - t0).toFixed(2));

      self.postMessage({
        type: "COMPLETE",
        requestId,
        source: "upload",
        datasetLabel,
        count: rawNumbers.length,
        modulus,
        numbers: rawNumbers,
        auditSummary: audit
      } as WorkerCompleteMessage);
    }
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Internal computation error in worker thread.";
    self.postMessage({
      type: "ERROR",
      requestId,
      message
    } as WorkerErrorMessage);
  }
};
