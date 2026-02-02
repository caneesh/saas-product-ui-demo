export const ANALYTICS_EVENTS = {
  PAGE_VIEW: "page_view",
  FLOW_STEP_VIEWED: "flow_step_viewed",
  FLOW_STEP_COMPLETED: "flow_step_completed",
  FLOW_SUBMITTED: "flow_submitted",
  FLOW_SUBMIT_FAILED: "flow_submit_failed",
  PRICING_SLIDER_CHANGED: "pricing_slider_changed",
  CTA_CLICKED: "cta_clicked",
} as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];
