import { useEffect, useMemo, useState } from "react";

import type { Problem, ProblemDifficulty } from "@/types";
import { problemsService } from "../services/problems.service";
import type { DifficultyFilter } from "../types/problems.types";

const DIFFICULTY_ORDER: Record<ProblemDifficulty, number> = {
  EASY: 1,
  MEDIUM: 2,
  HARD: 3,
};

export function useProblems() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<DifficultyFilter>("ALL");

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const data = await problemsService.getAll();
        setProblems(data);
      } catch (error) {
        console.error("Failed to load problems:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

  const filteredProblems = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return problems
      .filter((problem) => {
        const matchesDifficulty =
          selectedDifficulty === "ALL" ||
          problem.difficulty === selectedDifficulty;

        const matchesSearch =
          !searchValue ||
          problem.title.toLowerCase().includes(searchValue) ||
          problem.description.toLowerCase().includes(searchValue);

        return matchesDifficulty && matchesSearch;
      })
      .sort(
        (a, b) =>
          DIFFICULTY_ORDER[a.difficulty] -
          DIFFICULTY_ORDER[b.difficulty],
      );
  }, [problems, search, selectedDifficulty]);

  const resetFilters = () => {
    setSearch("");
    setSelectedDifficulty("ALL");
  };

  return {
    loading,
    search,
    setSearch,
    selectedDifficulty,
    setSelectedDifficulty,
    filteredProblems,
    resetFilters,
  };
}
