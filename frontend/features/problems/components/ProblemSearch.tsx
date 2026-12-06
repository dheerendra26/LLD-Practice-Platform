import { Search } from "lucide-react";

interface ProblemSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ProblemSearch({
  value,
  onChange,
}: ProblemSearchProps) {
  return (
    <div className="relative mt-8">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search problems..."
        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
      />
    </div>
  );
}
