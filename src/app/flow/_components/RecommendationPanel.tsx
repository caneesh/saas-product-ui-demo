"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RecommendationResult } from "@/lib/flow";
import { formatPrice } from "@/lib/pricing";

interface RecommendationPanelProps {
  recommendation: RecommendationResult | null;
}

export function RecommendationPanel({ recommendation }: RecommendationPanelProps) {
  if (!recommendation) {
    return (
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-base">Your recommendation</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Answer the questions to see your personalized recommendation.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-muted/30">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Your recommendation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Recommended tier</span>
          <Badge variant="secondary">{recommendation.tierName}</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Estimated price</span>
          <span className="font-semibold">
            {formatPrice(recommendation.estimatedPrice)}/mo
          </span>
        </div>
        <Separator />
        <div>
          <p className="text-sm font-medium mb-2">Why this plan?</p>
          <ul className="space-y-1">
            {recommendation.reasons.map((reason, i) => (
              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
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
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
