import { Sparkles } from "lucide-react";

interface EvaluationSummaryProps {
    summary?: string;
    score: number;
}

export default function EvaluationSummary({
    summary,
    score,
}: EvaluationSummaryProps) {
    return (
        <section className="rounded-3xl bg-slate-900 p-6 text-white sm:p-10">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                        <Sparkles className="h-4 w-4" />
                        AI EVALUATION COMPLETE
                    </div>

                    <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
                        Your Design Evaluation
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        {summary}
                    </p>
                </div>

                <div className="flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-full border-8 border-slate-700 bg-slate-800">
                    <span className="text-4xl font-bold">{score.toFixed(1)}</span>
                    <span className="text-xs text-slate-400">OUT OF 10</span>
                </div>
            </div>
        </section>
    );
}
