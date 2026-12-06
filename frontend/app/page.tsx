"use client";

import LLDLoader from "@/components/LLDLoader";

import BestScoreCard from "@/features/dashboard/components/BestScoreCard";
import DashboardHero from "@/features/dashboard/components/DashboardHero";
import DashboardStats from "@/features/dashboard/components/DashboardStats";
import QuickActions from "@/features/dashboard/components/QuickActions";
import RecentAttempts from "@/features/dashboard/components/RecentAttempts";
import { useDashboard } from "@/features/dashboard/hooks/useDashboard";

export default function DashboardPage() {
  const {
    loading,
    problems,
    attempts,
    completedAttempts,
    scores,
    averageScore,
    bestScore,
    recentAttempts,
  } = useDashboard();

  if (loading) {
    return <LLDLoader />;
  }

  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <DashboardHero />

        <DashboardStats
          problemCount={problems.length}
          attemptCount={attempts.length}
          completedCount={completedAttempts.length}
          averageScore={averageScore}
          hasScores={scores.length > 0}
        />

        {scores.length > 0 && <BestScoreCard bestScore={bestScore} />}

        <RecentAttempts attempts={recentAttempts} />

        <QuickActions />
      </div>
    </main>
  );
}
