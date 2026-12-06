"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CircleAlert, Loader2 } from "lucide-react";

import ProblemRequirements from "@/features/attempt-workspace/components/ProblemRequirements";
import SubmissionForm from "@/features/attempt-workspace/components/SubmissionForm";
import WorkspaceAlerts from "@/features/attempt-workspace/components/WorkspaceAlerts";
import WorkspaceHeader from "@/features/attempt-workspace/components/WorkspaceHeader";
import { useAttemptWorkspace } from "@/features/attempt-workspace/hooks/useAttemptWorkspace";

export default function AttemptWorkspacePage() {
  const params = useParams();
  const attemptId = params.id as string;

  const {
    attempt,
    submission,
    loading,
    saving,
    evaluating,
    error,
    successMessage,
    lastSavedAt,
    updateField,
    handleManualSave,
    handleEvaluate,
  } = useAttemptWorkspace(attemptId);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-slate-700" />
      </main>
    );
  }

  if (!attempt) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
        <div className="text-center">
          <CircleAlert className="mx-auto mb-4 h-10 w-10 text-red-500" />

          <h1 className="text-xl font-semibold text-slate-900">
            Attempt not found
          </h1>

          <Link href="/problems" className="mt-4 inline-block text-blue-600">
            Back to Problems
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <WorkspaceHeader
          problemTitle={attempt.problem.title}
          problemId={attempt.problemId}
          saving={saving}
          evaluating={evaluating}
          lastSavedAt={lastSavedAt}
          onSave={handleManualSave}
          onEvaluate={handleEvaluate}
        />

        <WorkspaceAlerts
          error={error}
          successMessage={successMessage}
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <SubmissionForm
            submission={submission}
            disabled={evaluating}
            onChange={updateField}
          />

          <ProblemRequirements
            requirements={attempt.problem.requirements}
            constraints={attempt.problem.constraints}
          />
        </div>
      </div>
    </main>
  );
}
