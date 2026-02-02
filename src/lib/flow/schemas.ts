import { z } from "zod";

export const stepSchemas = {
  "team-size": z.object({
    teamSize: z.string().min(1, "Please select a team size"),
  }),
  industry: z.object({
    industry: z.string().min(1, "Please select an industry"),
  }),
  "monthly-events": z.object({
    monthlyEvents: z.coerce.number().min(1000, "Please enter at least 1,000 events"),
  }),
  features: z.object({
    features: z.array(z.string()),
  }),
  goal: z.object({
    goal: z.string().min(10, "Please describe your goal in at least 10 characters"),
  }),
  contact: z.object({
    contact: z.object({
      name: z.string().min(2, "Name must be at least 2 characters"),
      email: z.string().email("Please enter a valid email"),
      company: z.string().min(2, "Company name must be at least 2 characters"),
    }),
  }),
};

export type StepId = keyof typeof stepSchemas;

export function getStepSchema(stepId: string) {
  return stepSchemas[stepId as StepId];
}
