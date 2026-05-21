export const mobileA11yLabels = Object.freeze({
  syntheticData: "Synthetic demo data",
  simulatedAlert: "Simulated draft, not sent",
  humanApprovalRequired: "Human approval required",
  degradedTraffic: "Traffic feed stale. Using cached traffic plus field reports.",
  blockedAntigravityEvidence:
    "Demo mode: synthetic incident only. Field verification drives the replan; no real alerts are sent."
});

export type MobileA11yLabelKey = keyof typeof mobileA11yLabels;
