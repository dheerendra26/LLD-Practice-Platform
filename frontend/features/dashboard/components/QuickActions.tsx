import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardList } from "lucide-react";

export default function QuickActions() {
    return (
        <section className="mt-10">
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-slate-900">Quick Actions</h2>

                <p className="mt-1 text-sm text-slate-500">
                    Continue practicing and improve your LLD skills.
                </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
                <Link
                    href="/problems"
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                    <BookOpen className="h-8 w-8 text-slate-700" />

                    <h3 className="mt-5 text-xl font-bold text-slate-900">
                        Browse Problems
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        Choose an LLD problem and start designing your solution.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-900">
                        Explore Problems
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </div>
                </Link>

                <Link
                    href="/attempts"
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                    <ClipboardList className="h-8 w-8 text-slate-700" />

                    <h3 className="mt-5 text-xl font-bold text-slate-900">
                        My Attempts
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        Review your previous solutions and AI evaluation results.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-900">
                        View Attempts
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </div>
                </Link>
            </div>
        </section>
    );
}
