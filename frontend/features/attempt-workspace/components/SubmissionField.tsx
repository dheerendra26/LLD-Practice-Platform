import type { Submission } from "@/types";
import type { SubmissionFieldConfig } from "../types/attempt-workspace.types";

interface SubmissionFieldProps {
    field: SubmissionFieldConfig;
    value: string;
    disabled: boolean;
    onChange: (field: keyof Submission, value: string) => void;
}

export default function SubmissionField({
    field,
    value,
    disabled,
    onChange,
}: SubmissionFieldProps) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-slate-900">
                    {field.label}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    {field.description}
                </p>
            </div>

            <textarea
                value={value}
                onChange={(event) => onChange(field.key, event.target.value)}
                placeholder={field.placeholder}
                rows={6}
                disabled={disabled}
                className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-600 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100"
            />
        </section>
    );
}
