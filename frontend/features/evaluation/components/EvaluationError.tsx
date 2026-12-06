import { AlertCircle, RefreshCw } from "lucide-react";

interface EvaluationErrorProps {
    error: string;
    onRetry: () => void;
}

export default function EvaluationError({
    error,
    onRetry,
}: EvaluationErrorProps) {
    return (
        <main className="min-h-[calc(100vh-64px)] bg-slate-50 px-4 py-8">
            <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-white p-6 text-center">
                <AlertCircle className="mx-auto h-10 w-10 text-red-500" />

                <h1 className="mt-4 text-xl font-bold text-slate-900">
                    Something went wrong
                </h1>

                <p className="mt-2 text-sm text-slate-600">{error}</p>

                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
                >
                    <RefreshCw className="h-4 w-4" />
                    Try Again
                </button>
            </div>
        </main>
    );
}
