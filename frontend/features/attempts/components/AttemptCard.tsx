import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Loader2,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";

import type { Attempt, ProblemDifficulty } from "@/types";

interface AttemptCardProps {
  attempt: Attempt;
  deleting: boolean;
  retrying: boolean;
  onDelete: (attemptId: string) => void;
  onRetry: (attemptId: string) => void;
}

const STATUS_STYLES: Record<Attempt["status"], string> = {
  COMPLETED: "bg-green-100 text-green-700",
  EVALUATING: "bg-blue-100 text-blue-700",
  SUBMITTED: "bg-purple-100 text-purple-700",
  FAILED: "bg-red-100 text-red-700",
  DRAFT: "bg-slate-100 text-slate-700",
};

const DIFFICULTY_STYLES: Record<ProblemDifficulty, string> = {
  EASY: "bg-green-50 text-green-700",
  MEDIUM: "bg-yellow-50 text-yellow-700",
  HARD: "bg-red-50 text-red-700",
};

function getAttemptLink(attempt: Attempt) {
  if (attempt.status === "COMPLETED" || attempt.status === "FAILED") {
    return `/attempts/${attempt.id}/evaluation`;
  }

  return `/attempts/${attempt.id}`;
}

function getActionText(attempt: Attempt) {
  switch (attempt.status) {
    case "COMPLETED":
      return "View Evaluation";
    case "FAILED":
      return "Retry Evaluation";
    case "EVALUATING":
    case "SUBMITTED":
      return "View Status";
    default:
      return "Continue Attempt";
  }
}

export default function AttemptCard({
  attempt,
  deleting,
  retrying,
  onDelete,
  onRetry,
}: AttemptCardProps) {
  const handleAction = (
    event: React.MouseEvent<HTMLButtonElement>,
    action: () => void,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    action();
  };

  return (
    <Link
      href={getAttemptLink(attempt)}
      className="group block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2 sm:gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[attempt.status]}`}
            >
              {attempt.status}
            </span>

            {attempt.problem?.difficulty && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${DIFFICULTY_STYLES[attempt.problem.difficulty]}`}
              >
                {attempt.problem.difficulty}
              </span>
            )}

            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock3 className="h-3.5 w-3.5" />
              {new Date(attempt.startedAt).toLocaleDateString()}
            </span>
          </div>

          <h2 className="truncate text-xl font-semibold text-slate-900">
            {attempt.problem?.title || "LLD Problem"}
          </h2>

          {attempt.status === "COMPLETED" && (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-green-700">
                <CheckCircle2 className="h-4 w-4" />
                Evaluation completed
              </div>

              {attempt.evaluation?.overallScore !== undefined &&
                attempt.evaluation.overallScore !== null && (
                  <div className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    Score: {Number(attempt.evaluation.overallScore).toFixed(1)}
                    /10
                  </div>
                )}
            </div>
          )}

          {attempt.status === "FAILED" && (
            <div className="mt-3 flex items-center gap-2 text-sm text-red-600">
              <RotateCcw className="h-4 w-4" />
              Evaluation failed — retry available
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 transition group-hover:text-slate-900">
            {attempt.status === "FAILED" ? (
              <button
                type="button"
                onClick={(event) =>
                  handleAction(event, () => onRetry(attempt.id))
                }
                disabled={retrying}
                className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {retrying ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Retrying...
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-4 w-4" />
                    Retry
                  </>
                )}
              </button>
            ) : (
              <>
                {getActionText(attempt)}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </>
            )}
          </div>

          <button
            type="button"
            onClick={(event) => handleAction(event, () => onDelete(attempt.id))}
            disabled={deleting}
            aria-label="Delete attempt"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {deleting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
