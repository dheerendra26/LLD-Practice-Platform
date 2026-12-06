import { useEffect, useState } from "react";

import type { Attempt } from "@/types";
import { attemptsService } from "../services/attempts.service";

export function useAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [retryingId, setRetryingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchAttempts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await attemptsService.getAll();

        if (!cancelled) {
          setAttempts(data);
        }
      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setError("Failed to load attempts.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchAttempts();

    return () => {
      cancelled = true;
    };
  }, []);

  const deleteAttempt = async (attemptId: string): Promise<boolean> => {
    try {
      setDeletingId(attemptId);
      setDeleteError("");

      await attemptsService.delete(attemptId);

      setAttempts((currentAttempts) =>
        currentAttempts.filter((attempt) => attempt.id !== attemptId),
      );

      return true;
    } catch (error) {
      console.error(error);
      setDeleteError("Failed to delete attempt. Please try again.");
      return false;
    } finally {
      setDeletingId(null);
    }
  };

  const retryEvaluation = async (attemptId: string) => {
    try {
      setRetryingId(attemptId);

      await attemptsService.retryEvaluation(attemptId);

      setAttempts((currentAttempts) =>
        currentAttempts.map((attempt) =>
          attempt.id === attemptId
            ? { ...attempt, status: "EVALUATING" }
            : attempt,
        ),
      );
    } catch (error) {
      console.error(error);
      window.alert("Failed to restart evaluation.");
    } finally {
      setRetryingId(null);
    }
  };

  const clearDeleteError = () => setDeleteError("");

  return {
    attempts,
    loading,
    error,
    deletingId,
    deleteError,
    retryingId,
    deleteAttempt,
    retryEvaluation,
    clearDeleteError,
  };
}
