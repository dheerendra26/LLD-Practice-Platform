import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";

import type { Evaluation } from "@/types";
import { evaluationService } from "../services/evaluation.service";

export function useEvaluation() {
  const params = useParams<{ id: string }>();
  const attemptId = params.id;

  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [loading, setLoading] = useState(true);
  const [retrying, setRetrying] = useState(false);
  const [error, setError] = useState("");

  const fetchEvaluation = useCallback(async () => {
    if (!attemptId) return;

    try {
      setLoading(true);
      setError("");

      const data = await evaluationService.getEvaluation(attemptId);
      setEvaluation(data);
    } catch (error) {
      console.error(error);
      setError("Failed to load evaluation.");
    } finally {
      setLoading(false);
    }
  }, [attemptId]);

  useEffect(() => {
    fetchEvaluation();
  }, [fetchEvaluation]);

  const handleRetryEvaluation = async () => {
    try {
      setRetrying(true);

      await evaluationService.retryEvaluation(attemptId);

      const data = await evaluationService.getEvaluation(attemptId);
      setEvaluation(data);
    } catch (error) {
      console.error(error);
    } finally {
      setRetrying(false);
    }
  };

  return {
    attemptId,
    evaluation,
    loading,
    retrying,
    error,
    fetchEvaluation,
    handleRetryEvaluation,
  };
}
