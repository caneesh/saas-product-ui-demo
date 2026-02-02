"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { StepConfig } from "@/lib/flow";

interface StepRadioProps {
  step: StepConfig;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function StepRadio({ step, value, onChange, error }: StepRadioProps) {
  return (
    <div className="space-y-4">
      <RadioGroup value={value} onValueChange={onChange}>
        {step.options?.map((option) => (
          <div
            key={option.value}
            className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
          >
            <RadioGroupItem value={option.value} id={option.value} />
            <Label htmlFor={option.value} className="flex-1 cursor-pointer font-normal">
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
