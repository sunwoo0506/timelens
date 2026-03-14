"use client";

import { useState } from "react";
import type { GenerateRequest, GenerateResponse } from "@/types";

export function useImageGeneration() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (request: GenerateRequest): Promise<string | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });
      const data: GenerateResponse = await res.json();
      if (!data.success) {
        throw new Error(data.error || "알 수 없는 오류가 발생했습니다.");
      }
      return data.image ?? null;
    } catch (e) {
      const msg = e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.";
      setError(msg);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  return { generate, isLoading, error, clearError };
}
