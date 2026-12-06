import Link from "next/link";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

interface EvaluationFailedProps {
    attemptId: string;
    errorMessage?: string;
    retrying: boolean;
    onRetry: () => void;
}

export default function EvaluationFailed({
    attemptId,
    errorMessage,
    retrying,
    onRetry,
}: EvaluationFailedProps) {
    return (
        <section className="mx-auto flex min-h-[calc(100vh-180px)] max-w-2xl items-center justify-center">
            <div className="w-full rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                    <AlertCircle className="h-7 w-7 text-red-600" />
                </div>

                <h1 className="mt-5 text-2xl font-bold text-slate-900">
                    Evaluation Failed
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                    We could not complete the AI evaluation for this attempt.
                </p>

                {errorMessage && (
                    <div className="mt-5 rounded-xl bg-red-50 p-4 text-left">
                        <p className="text-sm text-red-700">{errorMessage}</p>
                    </div>
                )}

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={onRetry}
                        disabled={retrying}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {retrying ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Retrying...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4" />
                                Retry Evaluation
                            </>
                        )}
                    </button>

                    <Link
                        href={`/attempts/${attemptId}`}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        Back to Attempt
                    </Link>
                </div>
            </div>
        </section>
    );
}
