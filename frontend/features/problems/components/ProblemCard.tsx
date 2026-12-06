import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ListChecks,
} from "lucide-react";

import type { Problem, ProblemDifficulty } from "@/types";

interface ProblemCardProps {
  problem: Problem;
}

const DIFFICULTY_STYLES: Record<ProblemDifficulty, string> = {
  EASY: "bg-green-100 text-green-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  HARD: "bg-red-100 text-red-700",
};

export default function ProblemCard({ problem }: ProblemCardProps) {
  const requirementCount = problem.requirements.length;

  return (
    <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-xl bg-slate-100 p-3">
          <BookOpen className="h-6 w-6 text-slate-700" />
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            DIFFICULTY_STYLES[problem.difficulty]
          }`}
        >
          {problem.difficulty}
        </span>
      </div>

      <h2 className="mt-6 text-xl font-bold text-slate-900">
        {problem.title}
      </h2>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
        {problem.description}
      </p>

      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <ListChecks className="h-4 w-4" />

        <span>
          {requirementCount}{" "}
          {requirementCount === 1 ? "requirement" : "requirements"}
        </span>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <Link
          href={`/problems/${problem.id}`}
          className="flex items-center justify-between text-sm font-semibold text-slate-900"
        >
          View Problem
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
