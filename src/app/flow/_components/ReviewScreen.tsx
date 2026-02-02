"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FlowAnswers, flowSteps } from "@/lib/flow";

interface ReviewScreenProps {
  answers: FlowAnswers;
  onEdit: (stepIndex: number) => void;
}

export function ReviewScreen({ answers, onEdit }: ReviewScreenProps) {
  const getDisplayValue = (fieldName: string): string => {
    switch (fieldName) {
      case "teamSize":
        return answers.teamSize;
      case "industry":
        const industryStep = flowSteps.find((s) => s.fieldName === "industry");
        return industryStep?.options?.find((o) => o.value === answers.industry)?.label || answers.industry;
      case "monthlyEvents":
        return answers.monthlyEvents.toLocaleString() + " events/month";
      case "features":
        if (answers.features.length === 0) return "None selected";
        const featureStep = flowSteps.find((s) => s.fieldName === "features");
        return answers.features
          .map((f) => featureStep?.options?.find((o) => o.value === f)?.label || f)
          .join(", ");
      case "goal":
        return answers.goal;
      case "contact":
        return `${answers.contact.name} (${answers.contact.email}) at ${answers.contact.company}`;
      default:
        return "";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Review your answers</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {flowSteps.map((step, index) => (
          <div key={step.id}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{step.title}</p>
                <p className="text-sm text-muted-foreground mt-1 break-words">
                  {getDisplayValue(step.fieldName)}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(index)}
                className="shrink-0"
              >
                Edit
              </Button>
            </div>
            {index < flowSteps.length - 1 && <Separator className="mt-4" />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
