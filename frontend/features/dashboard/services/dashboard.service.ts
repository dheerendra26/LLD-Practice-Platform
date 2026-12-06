import api from "@/lib/api";
import type { Attempt, Problem } from "@/types";

export const dashboardService = {
  async getProblems(): Promise<Problem[]> {
    const response = await api.get<Problem[]>("/problems");
    return response.data;
  },

  async getAttempts(): Promise<Attempt[]> {
    const response = await api.get<Attempt[]>("/attempts");
    return response.data;
  },
};
