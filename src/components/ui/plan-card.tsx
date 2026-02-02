import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PlanCardProps {
  name: string;
  price: string;
  priceDescription?: string;
  description: string;
  features: string[];
  recommended?: boolean;
  highlighted?: boolean;
  className?: string;
}

export function PlanCard({
  name,
  price,
  priceDescription,
  description,
  features,
  recommended,
  highlighted,
  className,
}: PlanCardProps) {
  return (
    <Card
      className={cn(
        "relative flex flex-col",
        highlighted && "border-primary shadow-md",
        className
      )}
    >
      {recommended && (
        <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">
          Recommended
        </Badge>
      )}
      <CardHeader>
        <CardTitle className="text-lg">{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <div className="mb-4">
          <span className="text-3xl font-bold">{price}</span>
          {priceDescription && (
            <span className="text-sm text-muted-foreground ml-1">
              {priceDescription}
            </span>
          )}
        </div>
        <ul className="mb-6 flex-1 space-y-2 text-sm">
          {features.map((feature, i) => (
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
          variant={highlighted ? "default" : "outline"}
          className="w-full"
        >
          <Link href="/flow">Get Started</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
