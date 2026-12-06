import { SearchX } from "lucide-react";

interface ProblemsEmptyStateProps {
  onReset: () => void;
}

export default function ProblemsEmptyState({
  onReset,
}: ProblemsEmptyStateProps) {
  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
      <SearchX className="mx-auto h-10 w-10 text-slate-400" />

      <h2 className="mt-4 text-xl font-semibold text-slate-900">
        No problems found
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Try changing your search or difficulty filter.
      </p>

      <button
        onClick={onReset}
        className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Clear Filters
      </button>
    </div>
  );
}
