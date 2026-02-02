"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Section } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FlowAnswers,
  flowSteps,
  getStepSchema,
  generateRecommendation,
} from "@/lib/flow";
import {
  Stepper,
  StepRadio,
  StepSelect,
  StepNumber,
  StepCheckbox,
  StepTextarea,
  StepContact,
  RecommendationPanel,
  ReviewScreen,
  SuccessScreen,
} from "./_components";

const STORAGE_KEY = "signaldock-flow-answers";

const defaultAnswers: FlowAnswers = {
  teamSize: "",
  industry: "",
  monthlyEvents: 100000,
  features: [],
  goal: "",
  contact: {
    name: "",
    email: "",
    company: "",
  },
};

type FlowState = "flow" | "review" | "submitting" | "success" | "error";

export default function FlowPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<FlowAnswers>(defaultAnswers);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [flowState, setFlowState] = useState<FlowState>("flow");
  const [leadId, setLeadId] = useState<string>("");
  const [submitError, setSubmitError] = useState<string>("");

  // Load saved answers from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setAnswers({ ...defaultAnswers, ...parsed });
      }
    } catch {
      // Ignore errors
    }
  }, []);

  // Save answers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Ignore errors
    }
  }, [answers]);

  const currentStepConfig = flowSteps[currentStep];
  const isLastStep = currentStep === flowSteps.length - 1;

  const recommendation = useMemo(() => {
    // Only generate recommendation if we have some answers
    if (answers.teamSize || answers.monthlyEvents) {
      return generateRecommendation(answers);
    }
    return null;
  }, [answers]);

  const validateCurrentStep = useCallback((): boolean => {
    const schema = getStepSchema(currentStepConfig.id);
    if (!schema) return true;

    const fieldName = currentStepConfig.fieldName;
    const value = fieldName === "contact"
      ? { contact: answers.contact }
      : { [fieldName]: answers[fieldName as keyof FlowAnswers] };

    const result = schema.safeParse(value);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const path = issue.path.join(".");
        fieldErrors[path] = issue.message;
      });
      setErrors(fieldErrors);
      return false;
    }

    setErrors({});
    return true;
  }, [currentStepConfig, answers]);

  const handleNext = useCallback(() => {
    if (!validateCurrentStep()) return;

    if (isLastStep) {
      setFlowState("review");
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  }, [validateCurrentStep, isLastStep]);

  const handleBack = useCallback(() => {
    if (flowState === "review") {
      setFlowState("flow");
      return;
    }
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setErrors({});
    }
  }, [currentStep, flowState]);

  const handleStepClick = useCallback((step: number) => {
    if (step <= currentStep) {
      setCurrentStep(step);
      setErrors({});
    }
  }, [currentStep]);

  const handleEdit = useCallback((stepIndex: number) => {
    setCurrentStep(stepIndex);
    setFlowState("flow");
    setErrors({});
  }, []);

  const updateAnswer = useCallback(<K extends keyof FlowAnswers>(
    field: K,
    value: FlowAnswers[K]
  ) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    setErrors({});
  }, []);

  const handleSubmit = useCallback(async () => {
    setFlowState("submitting");
    setSubmitError("");

    try {
      const payload = {
        contact: answers.contact,
        answers: {
          teamSize: answers.teamSize,
          industry: answers.industry,
          monthlyEvents: answers.monthlyEvents,
          features: answers.features,
          goal: answers.goal,
        },
        recommendation: recommendation ? {
          tier: recommendation.tierId,
          estimatedPrice: recommendation.estimatedPrice,
        } : null,
        metadata: {
          pageUrl: window.location.href,
          userAgent: navigator.userAgent,
          ts: new Date().toISOString(),
        },
      };

      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setLeadId(data.leadId);
      setFlowState("success");

      // Clear saved answers on success
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong");
      setFlowState("error");
    }
  }, [answers, recommendation]);

  const renderStepInput = () => {
    const step = currentStepConfig;
    const fieldName = step.fieldName as keyof FlowAnswers;

    switch (step.type) {
      case "radio":
        return (
          <StepRadio
            step={step}
            value={answers[fieldName] as string}
            onChange={(v) => updateAnswer(fieldName, v as FlowAnswers[typeof fieldName])}
            error={errors[fieldName]}
          />
        );
      case "select":
        return (
          <StepSelect
            step={step}
            value={answers[fieldName] as string}
            onChange={(v) => updateAnswer(fieldName, v as FlowAnswers[typeof fieldName])}
            error={errors[fieldName]}
          />
        );
      case "number":
        return (
          <StepNumber
            step={step}
            value={answers[fieldName] as number}
            onChange={(v) => updateAnswer(fieldName, v as FlowAnswers[typeof fieldName])}
            error={errors[fieldName]}
          />
        );
      case "checkbox":
        return (
          <StepCheckbox
            step={step}
            value={answers[fieldName] as string[]}
            onChange={(v) => updateAnswer(fieldName, v as FlowAnswers[typeof fieldName])}
            error={errors[fieldName]}
          />
        );
      case "textarea":
        return (
          <StepTextarea
            step={step}
            value={answers[fieldName] as string}
            onChange={(v) => updateAnswer(fieldName, v as FlowAnswers[typeof fieldName])}
            error={errors[fieldName]}
          />
        );
      case "contact":
        return (
          <StepContact
            step={step}
            value={answers.contact}
            onChange={(v) => updateAnswer("contact", v)}
            errors={{
              name: errors["contact.name"],
              email: errors["contact.email"],
              company: errors["contact.company"],
            }}
          />
        );
      default:
        return null;
    }
  };

  // Success state
  if (flowState === "success" && recommendation) {
    return (
      <Section className="py-16">
        <div className="max-w-2xl mx-auto">
          <SuccessScreen leadId={leadId} recommendation={recommendation} />
        </div>
      </Section>
    );
  }

  // Review state
  if (flowState === "review" || flowState === "submitting" || flowState === "error") {
    return (
      <Section className="py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ReviewScreen answers={answers} onEdit={handleEdit} />

              {flowState === "error" && submitError && (
                <div className="mt-4 p-4 rounded-lg bg-destructive/10 text-destructive text-sm">
                  {submitError}
                </div>
              )}

              <div className="mt-6 flex gap-4">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={flowState === "submitting"}
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={flowState === "submitting"}
                >
                  {flowState === "submitting" ? "Submitting..." : "Submit"}
                </Button>
              </div>
            </div>
            <div className="lg:sticky lg:top-20 lg:self-start">
              <RecommendationPanel recommendation={recommendation} />
            </div>
          </div>
        </div>
      </Section>
    );
  }

  // Flow state
  return (
    <Section className="py-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Stepper
            steps={flowSteps.length}
            currentStep={currentStep}
            onStepClick={handleStepClick}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{currentStepConfig.title}</CardTitle>
                <CardDescription>{currentStepConfig.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {renderStepInput()}

                <div className="mt-8 flex gap-4">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                  >
                    Back
                  </Button>
                  <Button onClick={handleNext}>
                    {isLastStep ? "Review" : "Next"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:sticky lg:top-20 lg:self-start">
            <RecommendationPanel recommendation={recommendation} />
          </div>
        </div>
      </div>
    </Section>
  );
}
