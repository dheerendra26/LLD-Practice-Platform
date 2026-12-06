import { CheckCircle2 } from "lucide-react";
import type { FeedbackItem } from "@/types";

interface FeedbackCardProps {
    item: FeedbackItem;
}

export default function FeedbackCard({ item }: FeedbackCardProps) {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">
                        {item.criterion}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        Confidence: {item.confidence}
                    </p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2">
                    <CheckCircle2 className="h-4 w-4 text-slate-700" />

                    <span className="text-sm font-bold text-slate-900">
                        {Number(item.score).toFixed(1)} / 10
                    </span>
                </div>
            </div>

            {item.evidence.length > 0 && (
                <div className="mt-5">
                    <h4 className="text-sm font-semibold text-slate-900">
                        What you did well
                    </h4>

                    <ul className="mt-2 space-y-2">
                        {item.evidence.map((evidence, index) => (
                            <li
                                key={index}
                                className="text-sm leading-6 text-slate-600"
                            >
                                • {evidence}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {item.concerns.length > 0 && (
                <div className="mt-5">
                    <h4 className="text-sm font-semibold text-slate-900">
                        Areas to improve
                    </h4>

                    <ul className="mt-2 space-y-2">
                        {item.concerns.map((concern, index) => (
                            <li
                                key={index}
                                className="text-sm leading-6 text-slate-600"
                            >
                                • {concern}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="mt-5 rounded-xl bg-slate-50 p-4">
                <h4 className="text-sm font-semibold text-slate-900">
                    Recommendation
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.suggestion}
                </p>
            </div>
        </article>
    );
}
