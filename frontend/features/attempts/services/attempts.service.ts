import api from "@/lib/api";
import type { Attempt } from "@/types";

export const attemptsService = {
  async getAll(): Promise<Attempt[]> {
    const response = await api.get<Attempt[]>("/attempts");
    return response.data;
  },

  async delete(attemptId: string): Promise<void> {
    await api.delete(`/attempts/${attemptId}`);
  },

  async retryEvaluation(attemptId: string): Promise<void> {
    await api.post(`/attempts/${attemptId}/evaluation`);
  },
};
