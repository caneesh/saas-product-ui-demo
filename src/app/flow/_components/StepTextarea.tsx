"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StepConfig } from "@/lib/flow";

interface StepTextareaProps {
  step: StepConfig;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function StepTextarea({ step, value, onChange, error }: StepTextareaProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={step.fieldName}>Your response</Label>
        <Textarea
          id={step.fieldName}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={step.placeholder}
          rows={5}
          className="resize-none"
        />
        <p className="text-sm text-muted-foreground">
          Be specific about your challenges and what success looks like.
        </p>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
