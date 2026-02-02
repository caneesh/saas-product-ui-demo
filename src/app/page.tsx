import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBar } from "@/components/ui/status-bar";

const howItWorks = [
  {
    step: "1",
    title: "Connect your workflows",
    description: "Integrate with your existing tools in minutes. We support 50+ platforms out of the box.",
  },
  {
    step: "2",
    title: "Monitor in real-time",
    description: "Get visibility into every workflow execution. Track latency, errors, and throughput.",
  },
  {
    step: "3",
    title: "Optimize and scale",
    description: "Use insights to identify bottlenecks and improve performance across your organization.",
  },
];

const features = [
  "Real-time workflow monitoring",
  "Automatic anomaly detection",
  "Custom alerting rules",
  "Team collaboration tools",
  "API access for custom integrations",
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <StatusBar />
            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Workflow telemetry for modern teams
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              SignalDock gives you visibility into your business processes.
              Monitor workflows, detect issues early, and optimize performance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/flow">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
          <Card className="lg:ml-auto lg:max-w-md">
            <CardHeader>
              <CardTitle className="text-lg">Quick setup</CardTitle>
              <CardDescription>
                Get started in 3 steps
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  1
                </div>
                <div className="text-sm">
                  <div className="font-medium">Answer a few questions</div>
                  <div className="text-muted-foreground">Tell us about your workflows</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  2
                </div>
                <div className="text-sm">
                  <div className="font-medium">Get a recommendation</div>
                  <div className="text-muted-foreground">We&apos;ll suggest the right plan</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  3
                </div>
                <div className="text-sm">
                  <div className="font-medium">Start monitoring</div>
                  <div className="text-muted-foreground">Deploy in minutes</div>
                </div>
              </div>
              <Button asChild className="w-full mt-4">
                <Link href="/flow">Try the guided flow</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* How it works */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="How it works"
          description="Three steps to workflow visibility"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {howItWorks.map((item) => (
            <Card key={item.step}>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-lg font-semibold text-primary-foreground">
                  {item.step}
                </div>
                <CardTitle className="mt-4 text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* What you get */}
      <Section>
        <SectionHeader
          title="What you get"
          description="Everything you need to monitor and optimize workflows"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border p-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 text-primary shrink-0"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-sm font-medium">{feature}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-muted/30">
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight">
            Ready to get started?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Complete our guided flow to get a personalized recommendation.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/flow">Try the guided flow</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
