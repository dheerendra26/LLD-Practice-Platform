import { Loader2 } from "lucide-react";

export default function EvaluationPending() {
    return (
        <section className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-slate-700" />

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
                Evaluating your solution...
            </h1>

            <p className="mt-2 text-sm text-slate-500">
                The AI is analyzing your Low-Level Design solution.
            </p>
        </section>
    );
}
