import { z } from "zod";

export type StepType = "radio" | "select" | "number" | "checkbox" | "textarea" | "contact";

export interface StepOption {
  value: string;
  label: string;
}

export interface StepConfig {
  id: string;
  title: string;
  description: string;
  fieldName: string;
  type: StepType;
  options?: StepOption[];
  placeholder?: string;
  helperText?: string;
}

export interface FlowAnswers {
  teamSize: string;
  industry: string;
  monthlyEvents: number;
  features: string[];
  goal: string;
  contact: {
    name: string;
    email: string;
    company: string;
  };
}

export interface RecommendationResult {
  tierId: string;
  tierName: string;
  estimatedPrice: number;
  reasons: string[];
}

export const flowAnswersSchema = z.object({
  teamSize: z.string().min(1, "Please select a team size"),
  industry: z.string().min(1, "Please select an industry"),
  monthlyEvents: z.number().min(1000, "Please enter a valid number"),
  features: z.array(z.string()),
  goal: z.string().min(10, "Please describe your goal in at least 10 characters"),
  contact: z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    company: z.string().min(2, "Company name must be at least 2 characters"),
  }),
});

export type FlowAnswersInput = z.infer<typeof flowAnswersSchema>;
