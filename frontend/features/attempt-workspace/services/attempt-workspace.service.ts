import api from "@/lib/api";
import type { Attempt, Submission } from "@/types";

export const attemptWorkspaceService = {
  async getAttempt(attemptId: string): Promise<Attempt> {
    const response = await api.get<Attempt>(`/attempts/${attemptId}`);
    return response.data;
  },

  async getSubmission(attemptId: string): Promise<Submission | null> {
    const response = await api.get<Submission | null>(
      `/attempts/${attemptId}/submission`,
    );
    return response.data;
  },

  async saveSubmission(
    attemptId: string,
    submission: Submission,
  ): Promise<void> {
    await api.put<Submission>(
      `/attempts/${attemptId}/submission`,
      submission,
    );
  },

  async evaluateAttempt(attemptId: string): Promise<void> {
    await api.post(`/attempts/${attemptId}/evaluation`);
  },
};
