import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function AttemptsEmptyState() {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <PlayCircle className="mx-auto mb-4 h-10 w-10 text-slate-400" />

            <h2 className="text-xl font-semibold text-slate-900">
                No attempts yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Start practicing a problem to see your attempts here.
            </p>

            <Link
                href="/problems"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
            >
                Browse Problems
                <ArrowRight className="h-4 w-4" />
            </Link>
        </div>
    );
}
