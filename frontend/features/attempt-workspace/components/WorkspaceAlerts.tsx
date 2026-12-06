import { CheckCircle2, CircleAlert } from "lucide-react";

interface WorkspaceAlertsProps {
    error: string;
    successMessage: string;
}

export default function WorkspaceAlerts({
    error,
    successMessage,
}: WorkspaceAlertsProps) {
    return (
        <>
            {error && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                    <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
                    <p className="text-sm">{error}</p>
                </div>
            )}

            {successMessage && (
                <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <p className="text-sm">{successMessage}</p>
                </div>
            )}
        </>
    );
}
