import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";

interface BestScoreCardProps {
  bestScore: number;
}

export default function BestScoreCard({ bestScore }: BestScoreCardProps) {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-slate-900 p-4">
            <Trophy className="h-7 w-7 text-white" />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-500">
              Your Best Score
            </p>

            <h2 className="mt-1 text-3xl font-bold text-slate-900">
              {bestScore.toFixed(1)}
              <span className="text-lg text-slate-400"> / 10</span>
            </h2>
          </div>
        </div>

        <Link
          href="/attempts"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900"
        >
          View All Attempts
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
