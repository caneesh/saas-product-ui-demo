"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StepConfig } from "@/lib/flow";

interface ContactValue {
  name: string;
  email: string;
  company: string;
}

interface StepContactProps {
  step: StepConfig;
  value: ContactValue;
  onChange: (value: ContactValue) => void;
  errors?: {
    name?: string;
    email?: string;
    company?: string;
  };
}

export function StepContact({ value, onChange, errors }: StepContactProps) {
  const handleChange = (field: keyof ContactValue, fieldValue: string) => {
    onChange({ ...value, [field]: fieldValue });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          type="text"
          value={value.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Jane Smith"
          aria-invalid={!!errors?.name}
          aria-describedby={errors?.name ? "name-error" : undefined}
        />
        {errors?.name && (
          <p id="name-error" className="text-sm text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Work email</Label>
        <Input
          id="email"
          type="email"
          value={value.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="jane@company.com"
          aria-invalid={!!errors?.email}
          aria-describedby={errors?.email ? "email-error" : undefined}
        />
        {errors?.email && (
          <p id="email-error" className="text-sm text-destructive">
            {errors.email}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="company">Company name</Label>
        <Input
          id="company"
          type="text"
          value={value.company}
          onChange={(e) => handleChange("company", e.target.value)}
          placeholder="Acme Inc."
          aria-invalid={!!errors?.company}
          aria-describedby={errors?.company ? "company-error" : undefined}
        />
        {errors?.company && (
          <p id="company-error" className="text-sm text-destructive">
            {errors.company}
          </p>
        )}
      </div>
    </div>
  );
}
