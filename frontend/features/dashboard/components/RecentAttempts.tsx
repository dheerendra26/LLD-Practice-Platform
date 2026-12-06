import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    Clock3,
    ClipboardList,
    Sparkles,
} from "lucide-react";

import type { Attempt } from "@/types";

interface RecentAttemptsProps {
    attempts: Attempt[];
}

const STATUS_STYLES: Record<Attempt["status"], string> = {
    DRAFT: "bg-slate-100 text-slate-700",
    SUBMITTED: "bg-purple-100 text-purple-700",
    EVALUATING: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700",
    FAILED: "bg-red-100 text-red-700",
};

function getAttemptLink(attempt: Attempt) {
    if (
        attempt.status === "COMPLETED" ||
        attempt.status === "FAILED" ||
        attempt.status === "EVALUATING"
    ) {
        return `/attempts/${attempt.id}/evaluation`;
    }

    return `/attempts/${attempt.id}`;
}

export default function RecentAttempts({ attempts }: RecentAttemptsProps) {
    return (
        <section className="mt-10">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        Recent Attempts
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Continue your work or review your latest evaluations.
                    </p>
                </div>

                {attempts.length > 0 && (
                    <Link
                        href="/attempts"
                        className="text-sm font-semibold text-slate-700 hover:text-slate-900"
                    >
                        View All
                    </Link>
                )}
            </div>

            {attempts.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <ClipboardList className="mx-auto h-9 w-9 text-slate-400" />

                    <h3 className="mt-4 text-lg font-semibold text-slate-900">
                        No attempts yet
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        Start solving a problem to track your progress here.
                    </p>

                    <Link
                        href="/problems"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
                    >
                        Browse Problems
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            ) : (
                <div className="space-y-3">
                    {attempts.map((attempt) => (
                        <Link
                            key={attempt.id}
                            href={getAttemptLink(attempt)}
                            className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[attempt.status]}`}
                                    >
                                        {attempt.status}
                                    </span>

                                    <span className="flex items-center gap-1 text-xs text-slate-500">
                                        <Clock3 className="h-3.5 w-3.5" />
                                        {new Date(attempt.startedAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <h3 className="mt-3 truncate text-lg font-semibold text-slate-900">
                                    {attempt.problem?.title || "LLD Problem"}
                                </h3>
                            </div>

                            <div className="flex items-center gap-3">
                                {attempt.status === "COMPLETED" &&
                                    attempt.evaluation?.overallScore !== undefined && (
                                        <div className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                                            <Sparkles className="h-4 w-4" />
                                            {Number(attempt.evaluation.overallScore).toFixed(1)}
                                            /10
                                        </div>
                                    )}

                                <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-900" />
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </section>
    );
}
