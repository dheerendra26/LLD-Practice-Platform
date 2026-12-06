import api from "@/lib/api";
import type { Evaluation } from "@/types";

export const evaluationService = {
  async getEvaluation(attemptId: string): Promise<Evaluation> {
    const response = await api.get<Evaluation>(
      `/attempts/${attemptId}/evaluation`,
    );

    return response.data;
  },

  async retryEvaluation(attemptId: string): Promise<void> {
    await api.post(`/attempts/${attemptId}/evaluation`);
  },
};
