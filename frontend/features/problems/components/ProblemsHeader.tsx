interface ProblemsHeaderProps {
  problemCount: number;
}

export default function ProblemsHeader({
  problemCount,
}: ProblemsHeaderProps) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-2 text-sm font-semibold tracking-wide text-slate-500">
          PRACTICE LIBRARY
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          LLD Problems
        </h1>

        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Search and practice real-world Low-Level Design problems.
        </p>
      </div>

      <div className="rounded-xl bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
        <span className="font-semibold text-slate-900">
          {problemCount}
        </span>{" "}
        problems available
      </div>
    </div>
  );
}
