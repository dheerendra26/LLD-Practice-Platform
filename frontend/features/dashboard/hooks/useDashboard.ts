import { useEffect, useMemo, useState } from "react";

import { useAuth } from "@/context/AuthContext";
import type { Attempt, Problem } from "@/types";
import { dashboardService } from "../services/dashboard.service";

export function useDashboard() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);

  const { user, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (authLoading) return;

    let cancelled = false;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const problemsData = await dashboardService.getProblems();

        if (cancelled) return;
        setProblems(problemsData);

        if (user) {
          const attemptsData = await dashboardService.getAttempts();

          if (cancelled) return;
          setAttempts(attemptsData);
        } else {
          setAttempts([]);
        }
      } catch (error) {
        console.error("Failed to load dashboard:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  const completedAttempts = useMemo(
    () => attempts.filter((attempt) => attempt.status === "COMPLETED"),
    [attempts],
  );

  const scores = useMemo(
    () =>
      completedAttempts
        .map((attempt) => Number(attempt.evaluation?.overallScore))
        .filter((score) => !Number.isNaN(score)),
    [completedAttempts],
  );

  const averageScore =
    scores.length > 0
      ? scores.reduce((total, score) => total + score, 0) / scores.length
      : 0;

  const bestScore = scores.length > 0 ? Math.max(...scores) : 0;

  return {
    loading,
    problems,
    attempts,
    completedAttempts,
    scores,
    averageScore,
    bestScore,
    recentAttempts: attempts.slice(0, 5),
  };
}
