import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function DashboardHero() {
    return (
        <section className="rounded-3xl bg-slate-900 px-6 py-10 text-white sm:px-10 sm:py-14">
            <p className="mb-3 text-sm font-semibold tracking-wide text-slate-300">
                LOW-LEVEL DESIGN PRACTICE
            </p>

            <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
                Practice. Design. Improve.
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Solve real-world Low-Level Design problems and receive AI-powered
                feedback on your architecture, design decisions, abstractions, and
                extensibility.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                    href="/problems"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                    <PlayCircle className="h-5 w-5" />
                    Start Practicing
                </Link>

                <Link
                    href="/attempts"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                    View My Attempts
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </section>
    );
}
