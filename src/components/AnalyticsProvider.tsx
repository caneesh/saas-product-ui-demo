"use client";

import { Suspense } from "react";
import { usePageView } from "@/lib/analytics";

function PageViewTracker() {
  usePageView();
  return null;
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
      {children}
    </>
  );
}
