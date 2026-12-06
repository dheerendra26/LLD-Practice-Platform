import api from "@/lib/api";
import type { Problem } from "@/types";

export const problemsService = {
  async getAll(): Promise<Problem[]> {
    const response = await api.get<Problem[]>("/problems");
    return response.data;
  },
};
