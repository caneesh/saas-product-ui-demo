export interface Tier {
  id: string;
  name: string;
  includedEvents: number;
  basePriceMonthly: number;
  overagePer1k: number;
  description: string;
  recommendedFor: string[];
  features: string[];
}

export const tiers: Tier[] = [
  {
    id: "starter",
    name: "Starter",
    includedEvents: 50000,
    basePriceMonthly: 49,
    overagePer1k: 0.5,
    description: "For small teams getting started with workflow monitoring",
    recommendedFor: [
      "Small teams (1-10 people)",
      "Basic monitoring needs",
      "Single workflow tracking",
    ],
    features: [
      "Up to 50k events/month",
      "7-day data retention",
      "Email alerts",
      "Basic dashboards",
      "Community support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    includedEvents: 500000,
    basePriceMonthly: 199,
    overagePer1k: 0.3,
    description: "For growing teams that need more capacity and features",
    recommendedFor: [
      "Medium teams (10-50 people)",
      "Multiple workflows",
      "Custom alerting needs",
    ],
    features: [
      "Up to 500k events/month",
      "30-day data retention",
      "Slack & webhook alerts",
      "Advanced dashboards",
      "Priority support",
      "Team collaboration",
      "API access",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    includedEvents: 2000000,
    basePriceMonthly: 599,
    overagePer1k: 0.15,
    description: "For large organizations with enterprise requirements",
    recommendedFor: [
      "Large teams (50+ people)",
      "Enterprise compliance needs",
      "High-volume workflows",
    ],
    features: [
      "Up to 2M events/month",
      "90-day data retention",
      "All alert integrations",
      "Custom dashboards",
      "Dedicated support",
      "SSO & SAML",
      "SOC2 compliance",
      "SLA guarantee",
    ],
  },
];

export function getTierById(id: string): Tier | undefined {
  return tiers.find((t) => t.id === id);
}
