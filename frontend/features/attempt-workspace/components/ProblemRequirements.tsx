import { CheckCircle2, CircleAlert } from "lucide-react";

interface ProblemRequirementsProps {
    requirements: string[];
    constraints?: string[];
}

export default function ProblemRequirements({
    requirements,
    constraints,
}: ProblemRequirementsProps) {
    return (
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
            <h2 className="text-lg font-semibold text-slate-900">
                Problem Requirements
            </h2>

            <div className="mt-5 space-y-4">
                {requirements.map((requirement) => (
                    <div key={requirement} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />

                        <span className="text-sm leading-6 text-slate-600">
                            {requirement}
                        </span>
                    </div>
                ))}
            </div>

            {constraints && constraints.length > 0 && (
                <>
                    <div className="my-6 border-t border-slate-200" />

                    <h3 className="font-semibold text-slate-900">Constraints</h3>

                    <div className="mt-4 space-y-3">
                        {constraints.map((constraint) => (
                            <div key={constraint} className="flex items-start gap-3">
                                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />

                                <span className="text-sm leading-6 text-slate-600">
                                    {constraint}
                                </span>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </aside>
    );
}
