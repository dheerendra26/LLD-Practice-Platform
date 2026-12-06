import { AlertTriangle, Loader2, X } from "lucide-react";

interface DeleteAttemptModalProps {
    problemTitle: string;
    deleting: boolean;
    error: string;
    onCancel: () => void;
    onConfirm: () => void;
}

export default function DeleteAttemptModal({
    problemTitle,
    deleting,
    error,
    onCancel,
    onConfirm,
}: DeleteAttemptModalProps) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !deleting) {
                    onCancel();
                }
            }}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="delete-attempt-title"
                aria-describedby="delete-attempt-description"
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
                <div className="mb-5 flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                        <AlertTriangle className="h-5 w-5" />
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={deleting}
                        aria-label="Close dialog"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <h2
                    id="delete-attempt-title"
                    className="text-xl font-semibold text-slate-900"
                >
                    Delete attempt?
                </h2>

                <p
                    id="delete-attempt-description"
                    className="mt-2 text-sm leading-6 text-slate-600"
                >
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-slate-800">
                        {problemTitle}
                    </span>
                    ? This action cannot be undone.
                </p>

                {error && (
                    <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                        {error}
                    </p>
                )}

                <div className="mt-7 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={deleting}
                        className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
                        {deleting ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
}
