import type { ProblemDifficulty } from "@/types";

export type DifficultyFilter = "ALL" | ProblemDifficulty;

export interface DifficultyFilterOption {
  label: string;
  value: DifficultyFilter;
}
