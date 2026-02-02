import { describe, it, expect } from "vitest";
import {
  calculatePrice,
  recommendTier,
  formatPrice,
  formatNumber,
  getClosestStep,
  tiers,
} from "@/lib/pricing";

describe("calculatePrice", () => {
  it("calculates base price for starter tier within limits", () => {
    const result = calculatePrice(30000, "starter");
    expect(result).not.toBeNull();
    expect(result!.basePrice).toBe(49);
    expect(result!.overageEvents).toBe(0);
    expect(result!.overagePrice).toBe(0);
    expect(result!.totalPrice).toBe(49);
  });

  it("calculates overage for starter tier exceeding limits", () => {
    const result = calculatePrice(60000, "starter");
    expect(result).not.toBeNull();
    expect(result!.overageEvents).toBe(10000);
    expect(result!.overagePrice).toBe(5); // 10k extra at $0.50/1k
    expect(result!.totalPrice).toBe(54);
  });

  it("calculates base price for growth tier within limits", () => {
    const result = calculatePrice(400000, "growth");
    expect(result).not.toBeNull();
    expect(result!.basePrice).toBe(199);
    expect(result!.overageEvents).toBe(0);
    expect(result!.totalPrice).toBe(199);
  });

  it("calculates overage for growth tier exceeding limits", () => {
    const result = calculatePrice(600000, "growth");
    expect(result).not.toBeNull();
    expect(result!.overageEvents).toBe(100000);
    expect(result!.overagePrice).toBe(30); // 100k extra at $0.30/1k
    expect(result!.totalPrice).toBe(229);
  });

  it("calculates base price for scale tier within limits", () => {
    const result = calculatePrice(1500000, "scale");
    expect(result).not.toBeNull();
    expect(result!.basePrice).toBe(599);
    expect(result!.overageEvents).toBe(0);
    expect(result!.totalPrice).toBe(599);
  });

  it("returns null for invalid tier", () => {
    const result = calculatePrice(100000, "invalid");
    expect(result).toBeNull();
  });
});

describe("recommendTier", () => {
  it("recommends starter for low volume", () => {
    const tier = recommendTier(30000);
    expect(tier.id).toBe("starter");
  });

  it("recommends growth for medium volume", () => {
    const tier = recommendTier(200000);
    expect(tier.id).toBe("growth");
  });

  it("recommends scale for high volume", () => {
    const tier = recommendTier(1000000);
    expect(tier.id).toBe("scale");
  });

  it("recommends scale when SSO is needed", () => {
    const tier = recommendTier(30000, { needsSSO: true });
    expect(tier.id).toBe("scale");
  });

  it("recommends scale when SOC2 is needed", () => {
    const tier = recommendTier(30000, { needsSOC2: true });
    expect(tier.id).toBe("scale");
  });

  it("recommends growth for medium team size", () => {
    const tier = recommendTier(30000, { teamSize: "medium" });
    expect(tier.id).toBe("growth");
  });

  it("recommends scale for large team size", () => {
    const tier = recommendTier(30000, { teamSize: "large" });
    expect(tier.id).toBe("scale");
  });
});

describe("formatPrice", () => {
  it("formats whole numbers without decimals", () => {
    expect(formatPrice(49)).toBe("$49");
    expect(formatPrice(199)).toBe("$199");
  });

  it("formats decimal numbers appropriately", () => {
    expect(formatPrice(49.5)).toBe("$49.5");
    expect(formatPrice(199.99)).toBe("$199.99");
  });
});

describe("formatNumber", () => {
  it("formats thousands with k suffix", () => {
    expect(formatNumber(1000)).toBe("1k");
    expect(formatNumber(50000)).toBe("50k");
    expect(formatNumber(500000)).toBe("500k");
  });

  it("formats millions with M suffix", () => {
    expect(formatNumber(1000000)).toBe("1.0M");
    expect(formatNumber(2000000)).toBe("2.0M");
  });

  it("returns small numbers as-is", () => {
    expect(formatNumber(500)).toBe("500");
    expect(formatNumber(999)).toBe("999");
  });
});

describe("getClosestStep", () => {
  it("returns exact match when value matches a step", () => {
    expect(getClosestStep(50000)).toBe(50000);
    expect(getClosestStep(500000)).toBe(500000);
  });

  it("returns closest step for in-between values", () => {
    expect(getClosestStep(80000)).toBe(100000); // Closer to 100k than 50k
    expect(getClosestStep(60000)).toBe(50000); // Closer to 50k than 100k
  });
});

describe("tiers", () => {
  it("has three tiers", () => {
    expect(tiers).toHaveLength(3);
  });

  it("tiers have required properties", () => {
    tiers.forEach((tier) => {
      expect(tier).toHaveProperty("id");
      expect(tier).toHaveProperty("name");
      expect(tier).toHaveProperty("includedEvents");
      expect(tier).toHaveProperty("basePriceMonthly");
      expect(tier).toHaveProperty("overagePer1k");
      expect(tier).toHaveProperty("features");
    });
  });

  it("tiers are in ascending order of price", () => {
    expect(tiers[0].basePriceMonthly).toBeLessThan(tiers[1].basePriceMonthly);
    expect(tiers[1].basePriceMonthly).toBeLessThan(tiers[2].basePriceMonthly);
  });
});
