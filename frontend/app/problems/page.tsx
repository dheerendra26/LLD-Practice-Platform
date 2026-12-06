"use client";

import LLDLoader from "@/components/LLDLoader";

import DifficultyFilter from "@/features/problems/components/DifficultyFilter";
import ProblemCard from "@/features/problems/components/ProblemCard";
import ProblemsEmptyState from "@/features/problems/components/ProblemsEmptyState";
import ProblemsHeader from "@/features/problems/components/ProblemsHeader";
import ProblemSearch from "@/features/problems/components/ProblemSearch";
import { useProblems } from "@/features/problems/hooks/useProblems";

export default function ProblemsPage() {
  const {
    loading,
    search,
    setSearch,
    selectedDifficulty,
    setSelectedDifficulty,
    filteredProblems,
    resetFilters,
  } = useProblems();

  if (loading) {
    return <LLDLoader />;
  }

  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <ProblemsHeader problemCount={filteredProblems.length} />

        <ProblemSearch value={search} onChange={setSearch} />

        <DifficultyFilter
          selectedDifficulty={selectedDifficulty}
          onChange={setSelectedDifficulty}
        />

        {filteredProblems.length === 0 ? (
          <ProblemsEmptyState onReset={resetFilters} />
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProblems.map((problem) => (
              <ProblemCard key={problem.id} problem={problem} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
