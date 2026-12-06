import { useEffect, useState } from "react";

import type { Attempt } from "@/types";
import { attemptsService } from "../services/attempts.service";

export function useAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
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

  const deleteAttempt = async (attemptId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this attempt?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(attemptId);

      await attemptsService.delete(attemptId);

      setAttempts((currentAttempts) =>
        currentAttempts.filter((attempt) => attempt.id !== attemptId),
      );
    } catch (error) {
      console.error(error);
      window.alert("Failed to delete attempt.");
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

  return {
    attempts,
    loading,
    error,
    deletingId,
    retryingId,
    deleteAttempt,
    retryEvaluation,
  };
}
