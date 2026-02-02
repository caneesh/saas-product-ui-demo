import { tiers, Tier } from "./tiers";

export interface PriceCalculation {
  tier: Tier;
  basePrice: number;
  includedEvents: number;
  overageEvents: number;
  overagePrice: number;
  totalPrice: number;
}

export function calculatePrice(events: number, tierId: string): PriceCalculation | null {
  const tier = tiers.find((t) => t.id === tierId);
  if (!tier) return null;

  const overageEvents = Math.max(0, events - tier.includedEvents);
  const overagePrice = Math.ceil(overageEvents / 1000) * tier.overagePer1k;
  const totalPrice = tier.basePriceMonthly + overagePrice;

  return {
    tier,
    basePrice: tier.basePriceMonthly,
    includedEvents: tier.includedEvents,
    overageEvents,
    overagePrice,
    totalPrice,
  };
}

export interface RecommendationFlags {
  needsSSO?: boolean;
  needsSOC2?: boolean;
  teamSize?: "small" | "medium" | "large";
}

export function recommendTier(events: number, flags?: RecommendationFlags): Tier {
  // If enterprise features are needed, recommend Scale
  if (flags?.needsSSO || flags?.needsSOC2) {
    return tiers[2]; // Scale
  }

  // Recommend based on team size if provided
  if (flags?.teamSize === "large") {
    return tiers[2]; // Scale
  }
  if (flags?.teamSize === "medium") {
    return tiers[1]; // Growth
  }

  // Otherwise, recommend based on event volume
  if (events <= 50000) {
    return tiers[0]; // Starter
  } else if (events <= 500000) {
    return tiers[1]; // Growth
  } else {
    return tiers[2]; // Scale
  }
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}k`;
  }
  return num.toString();
}

// Slider steps for logarithmic feel
export const eventSliderSteps = [
  10000, 25000, 50000, 100000, 250000, 500000, 750000, 1000000, 1500000, 2000000,
];

export function getClosestStep(value: number): number {
  return eventSliderSteps.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
  );
}
