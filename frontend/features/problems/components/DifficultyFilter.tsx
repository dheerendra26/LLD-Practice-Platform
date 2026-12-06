import type {
  DifficultyFilter as DifficultyFilterType,
  DifficultyFilterOption,
} from "../types/problems.types";

interface DifficultyFilterProps {
  selectedDifficulty: DifficultyFilterType;
  onChange: (difficulty: DifficultyFilterType) => void;
}

const FILTER_OPTIONS: DifficultyFilterOption[] = [
  { label: "All", value: "ALL" },
  { label: "Easy", value: "EASY" },
  { label: "Medium", value: "MEDIUM" },
  { label: "Hard", value: "HARD" },
];

export default function DifficultyFilter({
  selectedDifficulty,
  onChange,
}: DifficultyFilterProps) {
  return (
    <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
      {FILTER_OPTIONS.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onChange(filter.value)}
          className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            selectedDifficulty === filter.value
              ? "bg-slate-900 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
