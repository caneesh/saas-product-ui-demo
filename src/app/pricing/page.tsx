"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  tiers,
  calculatePrice,
  recommendTier,
  formatPrice,
  formatNumber,
  eventSliderSteps,
  getClosestStep,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const [events, setEvents] = useState(100000);
  const recommended = recommendTier(events);

  const handleSliderChange = useCallback((value: number[]) => {
    const stepIndex = Math.round((value[0] / 100) * (eventSliderSteps.length - 1));
    setEvents(eventSliderSteps[stepIndex]);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value.replace(/,/g, ""), 10);
    if (!isNaN(value) && value >= 0) {
      setEvents(getClosestStep(Math.min(value, 2000000)));
    }
  }, []);

  const sliderValue =
    (eventSliderSteps.indexOf(events) / (eventSliderSteps.length - 1)) * 100;

  return (
    <>
      <Section className="py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Pay based on your usage. No surprises.
          </p>
        </div>

        {/* Usage slider */}
        <div className="mt-12 max-w-xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">How many events per month?</CardTitle>
              <CardDescription>
                Adjust the slider to see pricing for your usage level
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Slider
                  value={[sliderValue]}
                  onValueChange={handleSliderChange}
                  max={100}
                  step={1}
                  className="w-full"
                  aria-label="Monthly events"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>10k</span>
                  <span>500k</span>
                  <span>2M</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Label htmlFor="events" className="text-sm whitespace-nowrap">
                  Monthly events:
                </Label>
                <Input
                  id="events"
                  type="text"
                  value={events.toLocaleString()}
                  onChange={handleInputChange}
                  className="max-w-32"
                  aria-label="Monthly events input"
                />
              </div>
              <div className="rounded-lg bg-muted p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Recommended plan:</span>
                  <Badge variant="secondary" className="text-sm">
                    {recommended.name}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pricing cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => {
            const calculation = calculatePrice(events, tier.id);
            const isRecommended = tier.id === recommended.id;

            return (
              <Card
                key={tier.id}
                className={cn(
                  "relative flex flex-col",
                  isRecommended && "border-primary shadow-md"
                )}
              >
                {isRecommended && (
                  <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                    Recommended
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <div className="mb-2">
                    <span className="text-3xl font-bold">
                      {formatPrice(calculation?.totalPrice ?? tier.basePriceMonthly)}
                    </span>
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>

                  {calculation && calculation.overageEvents > 0 && (
                    <div className="mb-4 text-xs text-muted-foreground space-y-1">
                      <div>
                        Base: {formatPrice(tier.basePriceMonthly)} for{" "}
                        {formatNumber(tier.includedEvents)} events
                      </div>
                      <div>
                        Overage: {formatPrice(calculation.overagePrice)} for{" "}
                        {formatNumber(calculation.overageEvents)} extra events
                      </div>
                    </div>
                  )}
                  {calculation && calculation.overageEvents === 0 && (
                    <div className="mb-4 text-xs text-muted-foreground">
                      Includes {formatNumber(tier.includedEvents)} events/month
                    </div>
                  )}

                  <ul className="mb-6 flex-1 space-y-2 text-sm">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 mt-0.5 text-primary shrink-0"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant={isRecommended ? "default" : "outline"}
                    className="w-full"
                  >
                    <Link href="/flow">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Feature comparison */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Compare features"
          description="See what's included in each plan"
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium">Feature</th>
                {tiers.map((tier) => (
                  <th key={tier.id} className="text-center py-3 px-4 font-medium">
                    {tier.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4 text-muted-foreground">Events included</td>
                <td className="text-center py-3 px-4">50k</td>
                <td className="text-center py-3 px-4">500k</td>
                <td className="text-center py-3 px-4">2M</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 text-muted-foreground">Data retention</td>
                <td className="text-center py-3 px-4">7 days</td>
                <td className="text-center py-3 px-4">30 days</td>
                <td className="text-center py-3 px-4">90 days</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 text-muted-foreground">Team members</td>
                <td className="text-center py-3 px-4">5</td>
                <td className="text-center py-3 px-4">25</td>
                <td className="text-center py-3 px-4">Unlimited</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 text-muted-foreground">API access</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">
                  <Check />
                </td>
                <td className="text-center py-3 px-4">
                  <Check />
                </td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 text-muted-foreground">SSO / SAML</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">
                  <Check />
                </td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 text-muted-foreground">SOC2 compliance</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">
                  <Check />
                </td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 text-muted-foreground">Support</td>
                <td className="text-center py-3 px-4">Community</td>
                <td className="text-center py-3 px-4">Priority</td>
                <td className="text-center py-3 px-4">Dedicated</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight">
            Not sure which plan is right for you?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Complete our guided flow and we&apos;ll recommend the best option.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/flow">Get a personalized recommendation</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}

function Check() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-primary mx-auto"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
