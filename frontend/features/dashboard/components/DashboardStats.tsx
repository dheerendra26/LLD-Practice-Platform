import {
    Award,
    BookOpen,
    CheckCircle2,
    ClipboardList,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface DashboardStatsProps {
    problemCount: number;
    attemptCount: number;
    completedCount: number;
    averageScore: number;
    hasScores: boolean;
}

interface Stat {
    label: string;
    value: number | string;
    icon: LucideIcon;
}

export default function DashboardStats({
    problemCount,
    attemptCount,
    completedCount,
    averageScore,
    hasScores,
}: DashboardStatsProps) {
    const stats: Stat[] = [
        {
            label: "Available Problems",
            value: problemCount,
            icon: BookOpen,
        },
        {
            label: "Total Attempts",
            value: attemptCount,
            icon: ClipboardList,
        },
        {
            label: "Completed",
            value: completedCount,
            icon: CheckCircle2,
        },
        {
            label: "Average Score",
            value: hasScores ? averageScore.toFixed(1) : "—",
            icon: Award,
        },
    ];

    return (
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">{stat.label}</p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {stat.value}
                                </p>
                            </div>

                            <div className="rounded-xl bg-slate-100 p-3">
                                <Icon className="h-6 w-6 text-slate-700" />
                            </div>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}
