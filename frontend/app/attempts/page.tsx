"use client";

import { AlertCircle } from "lucide-react";

import LLDLoader from "@/components/LLDLoader";

import AttemptCard from "@/features/attempts/components/AttemptCard";
import AttemptsEmptyState from "@/features/attempts/components/AttemptsEmptyState";
import AttemptsHeader from "@/features/attempts/components/AttemptsHeader";
import { useAttempts } from "@/features/attempts/hooks/useAttempts";

export default function AttemptsPage() {
  const {
    attempts,
    loading,
    error,
    deletingId,
    retryingId,
    deleteAttempt,
    retryEvaluation,
  } = useAttempts();

  if (loading) {
    return <LLDLoader />;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <AttemptsHeader />

        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!error && attempts.length === 0 && <AttemptsEmptyState />}

        {attempts.length > 0 && (
          <div className="space-y-4">
            {attempts.map((attempt) => (
              <AttemptCard
                key={attempt.id}
                attempt={attempt}
                deleting={deletingId === attempt.id}
                retrying={retryingId === attempt.id}
                onDelete={deleteAttempt}
                onRetry={retryEvaluation}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
