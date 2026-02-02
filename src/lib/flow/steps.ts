import { StepConfig } from "./types";

export const flowSteps: StepConfig[] = [
  {
    id: "team-size",
    title: "What's your team size?",
    description: "This helps us recommend the right plan for your organization.",
    fieldName: "teamSize",
    type: "radio",
    options: [
      { value: "1-10", label: "1-10 people" },
      { value: "11-50", label: "11-50 people" },
      { value: "51-200", label: "51-200 people" },
      { value: "200+", label: "200+ people" },
    ],
  },
  {
    id: "industry",
    title: "What industry are you in?",
    description: "Different industries have different workflow patterns.",
    fieldName: "industry",
    type: "select",
    options: [
      { value: "saas", label: "SaaS / Software" },
      { value: "fintech", label: "Fintech / Banking" },
      { value: "ecommerce", label: "E-commerce / Retail" },
      { value: "healthcare", label: "Healthcare" },
      { value: "manufacturing", label: "Manufacturing" },
      { value: "other", label: "Other" },
    ],
  },
  {
    id: "monthly-events",
    title: "How many workflow events per month?",
    description: "An event is any workflow execution, API call, or tracked action.",
    fieldName: "monthlyEvents",
    type: "number",
    placeholder: "100000",
    helperText: "Estimate is fine. You can adjust later.",
  },
  {
    id: "features",
    title: "Which features are important to you?",
    description: "Select all that apply to your requirements.",
    fieldName: "features",
    type: "checkbox",
    options: [
      { value: "sso", label: "SSO / SAML authentication" },
      { value: "soc2", label: "SOC2 compliance" },
      { value: "api", label: "API access" },
      { value: "custom-alerts", label: "Custom alerting rules" },
      { value: "long-retention", label: "Extended data retention (30+ days)" },
    ],
  },
  {
    id: "goal",
    title: "What are you trying to improve?",
    description: "Tell us about your workflow challenges or goals.",
    fieldName: "goal",
    type: "textarea",
    placeholder: "We want to get better visibility into our order processing workflows and identify bottlenecks...",
  },
  {
    id: "contact",
    title: "How can we reach you?",
    description: "We'll send your personalized recommendation to this email.",
    fieldName: "contact",
    type: "contact",
  },
];

export function getStepById(id: string): StepConfig | undefined {
  return flowSteps.find((step) => step.id === id);
}

export function getStepIndex(id: string): number {
  return flowSteps.findIndex((step) => step.id === id);
}
