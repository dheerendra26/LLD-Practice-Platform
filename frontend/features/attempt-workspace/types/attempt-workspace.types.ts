import type { Submission } from "@/types";

export interface SubmissionFieldConfig {
  key: keyof Submission;
  label: string;
  placeholder: string;
  description: string;
}

export const SUBMISSION_FIELDS: SubmissionFieldConfig[] = [
  {
    key: "assumptions",
    label: "Assumptions",
    placeholder: "Write the assumptions you are making for this system...",
    description:
      "Mention assumptions that help define the scope of your design.",
  },
  {
    key: "coreClasses",
    label: "Core Classes",
    placeholder: "Example: ParkingLot, ParkingFloor, ParkingSpot, Vehicle...",
    description: "List the main classes or entities in your design.",
  },
  {
    key: "responsibilities",
    label: "Class Responsibilities",
    placeholder: "Explain what responsibility each important class has...",
    description: "Describe what each class is responsible for.",
  },
  {
    key: "relationships",
    label: "Relationships",
    placeholder: "Explain how the classes are connected...",
    description: "Describe inheritance, composition, and associations.",
  },
  {
    key: "abstractions",
    label: "Interfaces & Abstractions",
    placeholder: "Describe interfaces, abstract classes, or abstractions...",
    description: "Explain how you separate common behavior.",
  },
  {
    key: "designDecisions",
    label: "Design Decisions",
    placeholder: "Explain important design patterns and decisions...",
    description: "Mention patterns such as Strategy, Factory, Observer, etc.",
  },
  {
    key: "extensibility",
    label: "Extensibility",
    placeholder: "Explain how the design can support future changes...",
    description: "Describe how new features can be added.",
  },
];
