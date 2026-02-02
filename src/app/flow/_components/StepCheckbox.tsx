"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { StepConfig } from "@/lib/flow";

interface StepCheckboxProps {
  step: StepConfig;
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
}

export function StepCheckbox({ step, value, onChange, error }: StepCheckboxProps) {
  const handleToggle = (optionValue: string, checked: boolean) => {
    if (checked) {
      onChange([...value, optionValue]);
    } else {
      onChange(value.filter((v) => v !== optionValue));
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {step.options?.map((option) => (
          <div
            key={option.value}
            className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
          >
            <Checkbox
              id={option.value}
              checked={value.includes(option.value)}
              onCheckedChange={(checked) => handleToggle(option.value, checked as boolean)}
            />
            <Label htmlFor={option.value} className="flex-1 cursor-pointer font-normal">
              {option.label}
            </Label>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Select all that apply. You can skip this step if none apply.
      </p>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
