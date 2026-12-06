import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import type { Attempt, Submission } from "@/types";
import { attemptWorkspaceService } from "../services/attempt-workspace.service";

const initialSubmission: Submission = {
  assumptions: "",
  coreClasses: "",
  responsibilities: "",
  relationships: "",
  abstractions: "",
  designDecisions: "",
  extensibility: "",
};

export function useAttemptWorkspace(attemptId: string) {
  const router = useRouter();

  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [submission, setSubmission] = useState<Submission>(initialSubmission);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);

  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isInitialLoadRef = useRef(true);

  useEffect(() => {
    let cancelled = false;

    const fetchAttempt = async () => {
      try {
        setLoading(true);
        setError("");

        const attemptData = await attemptWorkspaceService.getAttempt(attemptId);

        if (cancelled) return;
        setAttempt(attemptData);

        const submissionData =
          await attemptWorkspaceService.getSubmission(attemptId);

        if (cancelled) return;

        if (submissionData) {
          setSubmission({
            assumptions: submissionData.assumptions || "",
            coreClasses: submissionData.coreClasses || "",
            responsibilities: submissionData.responsibilities || "",
            relationships: submissionData.relationships || "",
            abstractions: submissionData.abstractions || "",
            designDecisions: submissionData.designDecisions || "",
            extensibility: submissionData.extensibility || "",
          });

          setLastSavedAt(new Date());
        }

        setAutoSaveEnabled(true);
      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setError("Failed to load attempt.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (attemptId) {
      fetchAttempt();
    }

    return () => {
      cancelled = true;

      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }

      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
      }
    };
  }, [attemptId]);

  const saveSubmissionToServer = useCallback(
    async (submissionData: Submission, showMessage = false) => {
      try {
        setSaving(true);
        setError("");

        await attemptWorkspaceService.saveSubmission(attemptId, submissionData);

        setLastSavedAt(new Date());

        if (showMessage) {
          setSuccessMessage("Draft saved successfully");

          if (successTimerRef.current) {
            clearTimeout(successTimerRef.current);
          }

          successTimerRef.current = setTimeout(() => {
            setSuccessMessage("");
          }, 2500);
        }

        return true;
      } catch (error) {
        console.error(error);
        setError("Failed to save submission.");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [attemptId],
  );

  useEffect(() => {
    if (!autoSaveEnabled || loading || evaluating) {
      return;
    }

    if (isInitialLoadRef.current) {
      isInitialLoadRef.current = false;
      return;
    }

    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = setTimeout(() => {
      saveSubmissionToServer(submission);
    }, 1500);

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [
    submission,
    autoSaveEnabled,
    loading,
    evaluating,
    saveSubmissionToServer,
  ]);

  const updateField = (field: keyof Submission, value: string) => {
    setSubmission((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSuccessMessage("");
  };

  const handleManualSave = async () => {
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    await saveSubmissionToServer(submission, true);
  };

  const handleEvaluate = async () => {
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    setEvaluating(true);
    setError("");
    setSuccessMessage("");

    const saved = await saveSubmissionToServer(submission);

    if (!saved) {
      setEvaluating(false);
      return;
    }

    try {
      await attemptWorkspaceService.evaluateAttempt(attemptId);
      router.push(`/attempts/${attemptId}/evaluation`);
    } catch (error) {
      console.error(error);
      setError("Failed to evaluate your solution. Please try again.");
      setEvaluating(false);
    }
  };

  return {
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
  };
}
