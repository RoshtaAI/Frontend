"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type ProcessingStatus =
  | "IDLE"
  | "UPLOADED"
  | "PROCESSING"
  | "NEEDS_REVIEW"
  | "CONFIRMED"
  | "FAILED";

type ProcessingContextType = {
  currentPrescriptionId: string | null;
  status: ProcessingStatus;
  error: string | null;
  setUploaded: (id: string) => void;
  startProcessing: (id: string) => void;
  finishProcessing: () => void;
  failProcessing: (error: string) => void;
  resetProcessing: () => void;
  setConfirmed: () => void;
};

const ProcessingContext = createContext<
  ProcessingContextType | undefined
>(undefined);

export function ProcessingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currentPrescriptionId, setCurrentPrescriptionId] =
    useState<string | null>(null);

  const [status, setStatus] = useState<ProcessingStatus>("IDLE");
  const [error, setError] = useState<string | null>(null);

  const setUploaded = (id: string) => {
    setCurrentPrescriptionId(id);
    setStatus("UPLOADED");
    setError(null);
  };

  const startProcessing = (id: string) => {
    setCurrentPrescriptionId(id);
    setStatus("PROCESSING");
    setError(null);
  };

  const finishProcessing = () => {
    setStatus("NEEDS_REVIEW");
    setError(null);
  };

  const failProcessing = (message: string) => {
    setStatus("FAILED");
    setError(message);
  };

  const setConfirmed = () => {
    setStatus("CONFIRMED");
    setError(null);
  };

  const resetProcessing = () => {
    setCurrentPrescriptionId(null);
    setStatus("IDLE");
    setError(null);
  };

  return (
    <ProcessingContext.Provider
      value={{
        currentPrescriptionId,
        status,
        error,
        setUploaded,
        startProcessing,
        finishProcessing,
        failProcessing,
        resetProcessing,
        setConfirmed,
      }}
    >
      {children}
    </ProcessingContext.Provider>
  );
}

export function useProcessing() {
  const context = useContext(ProcessingContext);

  if (!context) {
    throw new Error(
      "useProcessing must be used inside ProcessingProvider"
    );
  }

  return context;
}
