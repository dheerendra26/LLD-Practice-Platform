import Link from "next/link";
import { ArrowLeft, CheckCircle2, Loader2, Save, Send } from "lucide-react";

interface WorkspaceHeaderProps {
    problemTitle: string;
    problemId: string;
    saving: boolean;
    evaluating: boolean;
    lastSavedAt: Date | null;
    onSave: () => void;
    onEvaluate: () => void;
}

export default function WorkspaceHeader({
    problemTitle,
    problemId,
    saving,
    evaluating,
    lastSavedAt,
    onSave,
    onEvaluate,
}: WorkspaceHeaderProps) {
    return (
        <>
            <div className="mb-6">
                <Link
                    href={`/problems/${problemId}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Problem
                </Link>
            </div>

            <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                <div>
                    <p className="mb-2 text-sm font-medium text-slate-500">
                        LLD ATTEMPT
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        {problemTitle}
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                        Write your Low-Level Design solution below. Your work is
                        automatically saved while you type.
                    </p>

                    <div className="mt-3 text-sm">
                        {saving ? (
                            <span className="flex items-center gap-2 text-slate-500">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Saving changes...
                            </span>
                        ) : lastSavedAt ? (
                            <span className="flex items-center gap-2 text-green-600">
                                <CheckCircle2 className="h-4 w-4" />
                                Auto-saved
                            </span>
                        ) : (
                            <span className="text-slate-500">
                                Start writing your solution
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    <button
                        type="button"
                        onClick={onSave}
                        disabled={saving || evaluating}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {saving ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Save className="h-4 w-4" />
                        )}
                        {saving ? "Saving..." : "Save Draft"}
                    </button>

                    <button
                        type="button"
                        onClick={onEvaluate}
                        disabled={saving || evaluating}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {evaluating ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                        {evaluating ? "Evaluating..." : "Evaluate Solution"}
                    </button>
                </div>
            </div>
        </>
    );
}
