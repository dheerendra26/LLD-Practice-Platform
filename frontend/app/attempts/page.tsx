"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";

import LLDLoader from "@/components/LLDLoader";

import AttemptCard from "@/features/attempts/components/AttemptCard";
import AttemptsEmptyState from "@/features/attempts/components/AttemptsEmptyState";
import AttemptsHeader from "@/features/attempts/components/AttemptsHeader";
import DeleteAttemptModal from "@/features/attempts/components/DeleteAttemptModal";
import { useAttempts } from "@/features/attempts/hooks/useAttempts";
import type { Attempt } from "@/types";

export default function AttemptsPage() {
  const [deleteTarget, setDeleteTarget] = useState<Attempt | null>(null);

  const {
    attempts,
    loading,
    error,
    deletingId,
    deleteError,
    retryingId,
    deleteAttempt,
    retryEvaluation,
    clearDeleteError,
  } = useAttempts();

  const handleDelete = async () => {
    if (!deleteTarget) return;

    const deleted = await deleteAttempt(deleteTarget.id);

    if (deleted) {
      setDeleteTarget(null);
    }
  };

  const openDeleteModal = (attemptId: string) => {
    const attempt = attempts.find((item) => item.id === attemptId);

    if (attempt) {
      clearDeleteError();
      setDeleteTarget(attempt);
    }
  };

  const closeDeleteModal = () => {
    if (deletingId) return;

    clearDeleteError();
    setDeleteTarget(null);
  };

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
                onDelete={openDeleteModal}
                onRetry={retryEvaluation}
              />
            ))}
          </div>
        )}
      </div>

      {deleteTarget && (
        <DeleteAttemptModal
          problemTitle={deleteTarget.problem?.title || "this attempt"}
          deleting={deletingId === deleteTarget.id}
          error={deleteError}
          onCancel={closeDeleteModal}
          onConfirm={handleDelete}
        />
      )}
    </main>
  );
}
