import { FlowAnswers, RecommendationResult } from "./types";
import { recommendTier, calculatePrice, RecommendationFlags } from "@/lib/pricing";

export function generateRecommendation(
  answers: Partial<FlowAnswers>
): RecommendationResult {
  const flags: RecommendationFlags = {};
  const reasons: string[] = [];

  // Determine team size category
  if (answers.teamSize) {
    if (answers.teamSize === "200+" || answers.teamSize === "51-200") {
      flags.teamSize = "large";
      reasons.push("Large team size requires enterprise features");
    } else if (answers.teamSize === "11-50") {
      flags.teamSize = "medium";
      reasons.push("Medium team benefits from collaboration tools");
    } else {
      flags.teamSize = "small";
      reasons.push("Starter plan is great for small teams");
    }
  }

  // Check feature requirements
  if (answers.features?.includes("sso")) {
    flags.needsSSO = true;
    reasons.push("SSO is only available on Scale plan");
  }
  if (answers.features?.includes("soc2")) {
    flags.needsSOC2 = true;
    reasons.push("SOC2 compliance requires Scale plan");
  }
  if (answers.features?.includes("api") && !flags.needsSSO && !flags.needsSOC2) {
    if (!reasons.some(r => r.includes("API"))) {
      reasons.push("API access available on Growth and Scale plans");
    }
  }
  if (answers.features?.includes("long-retention")) {
    reasons.push("Extended retention available on Growth and Scale");
  }

  // Get recommended tier based on events and flags
  const events = answers.monthlyEvents || 100000;
  const tier = recommendTier(events, flags);
  const calculation = calculatePrice(events, tier.id);

  // Add volume-based reason if not already covered
  if (!reasons.length) {
    if (events <= 50000) {
      reasons.push("Starter plan covers your event volume");
    } else if (events <= 500000) {
      reasons.push("Growth plan matches your event volume");
    } else {
      reasons.push("Scale plan handles high event volumes");
    }
  }

  // Industry-specific notes
  if (answers.industry === "fintech" || answers.industry === "healthcare") {
    if (!flags.needsSOC2) {
      reasons.push("Consider SOC2 compliance for regulated industries");
    }
  }

  return {
    tierId: tier.id,
    tierName: tier.name,
    estimatedPrice: calculation?.totalPrice ?? tier.basePriceMonthly,
    reasons: reasons.slice(0, 3), // Limit to top 3 reasons
  };
}
