"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { PRNGAlgorithm, LCGParams } from "../lib/prng/algorithms";
import {
  WorkerInMessage,
  WorkerOutMessage,
  WorkerCompleteMessage
} from "../workers/prng.worker";

export interface UsePRNGWorkerState {
  isComputing: boolean;
  progress: number;
  stage: string;
  result: WorkerCompleteMessage | null;
  error: string | null;
}

export function usePRNGWorker() {
  const workerRef = useRef<Worker | null>(null);
  const requestIdRef = useRef<number>(0);
  const [state, setState] = useState<UsePRNGWorkerState>({
    isComputing: false,
    progress: 0,
    stage: "",
    result: null,
    error: null
  });

  const initWorker = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (workerRef.current) {
      workerRef.current.terminate();
    }

    try {
      const worker = new Worker(new URL("../workers/prng.worker.ts", import.meta.url));
      worker.onmessage = (e: MessageEvent<WorkerOutMessage>) => {
        const msg = e.data;
        if (msg.requestId !== requestIdRef.current) {
          return;
        }
        if (msg.type === "PROGRESS") {
          setState((prev) => ({
            ...prev,
            progress: msg.progress,
            stage: msg.stage
          }));
        } else if (msg.type === "COMPLETE") {
          setState({
            isComputing: false,
            progress: 100,
            stage: "stageCompleted",
            result: msg,
            error: null
          });
        } else if (msg.type === "ERROR") {
          setState((prev) => ({
            ...prev,
            isComputing: false,
            error: msg.message,
            stage: "stageFailed"
          }));
        }
      };

      worker.onerror = (err) => {
        setState((prev) => ({
          ...prev,
          isComputing: false,
          error: err.message || "Worker thread encountered a runtime error.",
          stage: "stageFailed"
        }));
      };

      workerRef.current = worker;
      return worker;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    initWorker();
    return () => {
      requestIdRef.current += 1;
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
  }, [initWorker]);

  const generate = useCallback(
    (
      algorithm: PRNGAlgorithm,
      seed: number,
      count: number,
      lcgParams?: LCGParams,
      msDigits?: number
    ) => {
      let worker = workerRef.current;
      if (!worker) {
        worker = initWorker();
      }
      if (!worker) {
        setState((prev) => ({
          ...prev,
          isComputing: false,
          error: "Failed to initialize Web Worker.",
          stage: "stageFailed"
        }));
        return;
      }

      const nextId = ++requestIdRef.current;

      setState((prev) => ({
        ...prev,
        isComputing: true,
        progress: 5,
        stage: "stageStarting",
        error: null
      }));

      const msg: WorkerInMessage = {
        type: "GENERATE_AND_AUDIT",
        requestId: nextId,
        algorithm,
        seed,
        count,
        lcgParams,
        msDigits
      };
      worker.postMessage(msg);
    },
    [initWorker]
  );

  const auditData = useCallback(
    (rawNumbers: number[], modulus: number, datasetLabel?: string) => {
      let worker = workerRef.current;
      if (!worker) {
        worker = initWorker();
      }
      if (!worker) {
        setState((prev) => ({
          ...prev,
          isComputing: false,
          error: "Failed to initialize Web Worker.",
          stage: "stageFailed"
        }));
        return;
      }

      const nextId = ++requestIdRef.current;

      setState((prev) => ({
        ...prev,
        isComputing: true,
        progress: 10,
        stage: "stageUploading",
        error: null
      }));

      const msg: WorkerInMessage = {
        type: "AUDIT_RAW_DATA",
        requestId: nextId,
        rawNumbers,
        modulus,
        datasetLabel
      };
      worker.postMessage(msg);
    },
    [initWorker]
  );

  const cancel = useCallback(() => {
    requestIdRef.current += 1;
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
      initWorker();
    }
    setState((prev) => ({
      ...prev,
      isComputing: false,
      stage: "stageCanceled",
      progress: 0
    }));
  }, [initWorker]);

  return {
    ...state,
    generate,
    auditData,
    cancel
  };
}
