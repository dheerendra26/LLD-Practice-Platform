import type { Submission } from "@/types";
import SubmissionField from "./SubmissionField";
import { SUBMISSION_FIELDS } from "../types/attempt-workspace.types";

interface SubmissionFormProps {
    submission: Submission;
    disabled: boolean;
    onChange: (field: keyof Submission, value: string) => void;
}

export default function SubmissionForm({
    submission,
    disabled,
    onChange,
}: SubmissionFormProps) {
    return (
        <div className="space-y-6">
            {SUBMISSION_FIELDS.map((field) => (
                <SubmissionField
                    key={field.key}
                    field={field}
                    value={submission[field.key] || ""}
                    disabled={disabled}
                    onChange={onChange}
                />
            ))}
        </div>
    );
}
