"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import EvaluationError from "@/features/evaluation/components/EvaluationError";
import EvaluationFailed from "@/features/evaluation/components/EvaluationFailed";
import EvaluationLoading from "@/features/evaluation/components/EvaluationLoading";
import EvaluationPending from "@/features/evaluation/components/EvaluationPending";
import EvaluationSummary from "@/features/evaluation/components/EvaluationSummary";
import FeedbackCard from "@/features/evaluation/components/FeedbackCard";
import { useEvaluation } from "@/features/evaluation/hooks/useEvaluation";

export default function EvaluationPage() {
  const {
    attemptId,
    evaluation,
    loading,
    retrying,
    error,
    fetchEvaluation,
    handleRetryEvaluation,
  } = useEvaluation();

  if (loading) {
    return <EvaluationLoading />;
  }

  if (error && !evaluation) {
    return (
      <EvaluationError
        error={error}
        onRetry={fetchEvaluation}
      />
    );
  }

  if (!evaluation) {
    return null;
  }

  const score = Number(evaluation.overallScore ?? 0);

  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href={`/attempts/${attemptId}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Attempt
        </Link>

        {evaluation.status === "FAILED" && (
          <EvaluationFailed
            attemptId={attemptId}
            errorMessage={evaluation.errorMessage}
            retrying={retrying}
            onRetry={handleRetryEvaluation}
          />
        )}

        {evaluation.status === "COMPLETED" && (
          <>
            <EvaluationSummary
              summary={evaluation.summary}
              score={score}
            />

            <section className="mt-8 space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Detailed Feedback
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Review each area of your Low-Level Design solution.
                </p>
              </div>

              {evaluation.feedback.map((item) => (
                <FeedbackCard key={item.id} item={item} />
              ))}
            </section>
          </>
        )}

        {(evaluation.status === "PENDING" ||
          evaluation.status === "EVALUATING") && <EvaluationPending />}
      </div>
    </main>
  );
}
