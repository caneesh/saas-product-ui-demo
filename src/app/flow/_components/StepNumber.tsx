"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StepConfig } from "@/lib/flow";

interface StepNumberProps {
  step: StepConfig;
  value: number;
  onChange: (value: number) => void;
  error?: string;
}

export function StepNumber({ step, value, onChange, error }: StepNumberProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={step.fieldName}>Monthly events</Label>
        <Input
          id={step.fieldName}
          type="text"
          inputMode="numeric"
          value={value ? value.toLocaleString() : ""}
          onChange={(e) => {
            const num = parseInt(e.target.value.replace(/,/g, ""), 10);
            if (!isNaN(num)) {
              onChange(num);
            } else if (e.target.value === "") {
              onChange(0);
            }
          }}
          placeholder={step.placeholder}
          className="text-lg"
          aria-describedby={step.helperText ? `${step.fieldName}-helper` : undefined}
        />
        {step.helperText && (
          <p id={`${step.fieldName}-helper`} className="text-sm text-muted-foreground">
            {step.helperText}
          </p>
        )}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
