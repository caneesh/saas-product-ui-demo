"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { StepConfig } from "@/lib/flow";

interface StepSelectProps {
  step: StepConfig;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function StepSelect({ step, value, onChange, error }: StepSelectProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={step.fieldName}>Select an option</Label>
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id={step.fieldName} className="w-full">
            <SelectValue placeholder="Choose..." />
          </SelectTrigger>
          <SelectContent>
            {step.options?.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
