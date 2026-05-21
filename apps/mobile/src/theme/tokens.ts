export const mobileTheme = Object.freeze({
  colors: Object.freeze({
    background: "#F7F9FB",
    surface: "#FFFFFF",
    textPrimary: "#18202A",
    textSecondary: "#5D6877",
    border: "#D8DEE8",
    focus: "#2563EB"
  }),
  semantic: Object.freeze({
    flood: "#2563EB",
    waterMain: "#0891B2",
    heat: "#D97706",
    degraded: "#B45309",
    verified: "#15803D",
    critical: "#DC2626",
    neutral: "#64748B"
  }),
  operational: Object.freeze({
    severity: Object.freeze({
      low: "#64748B",
      guarded: "#B45309",
      high: "#EA580C",
      critical: "#DC2626"
    }),
    confidence: Object.freeze({
      possible: "#64748B",
      probable: "#2563EB",
      likely: "#0E7490",
      confirmed: "#15803D"
    }),
    sync: Object.freeze({
      synced: "#15803D",
      pendingSync: "#B45309",
      failedSync: "#DC2626"
    }),
    sourceQuality: Object.freeze({
      fresh: "#15803D",
      degraded: "#B45309",
      unavailable: "#DC2626"
    })
  }),
  radii: Object.freeze({
    card: 8,
    control: 8,
    sheet: 8
  }),
  spacing: Object.freeze({
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32
  }),
  typography: Object.freeze({
    family: "System",
    screenTitle: Object.freeze({ size: 22, lineHeight: 28, weight: "700" }),
    title: Object.freeze({ size: 18, lineHeight: 24, weight: "700" }),
    body: Object.freeze({ size: 16, lineHeight: 22, weight: "400" }),
    metadata: Object.freeze({ size: 13, lineHeight: 18, weight: "500" }),
    control: Object.freeze({ size: 16, lineHeight: 20, weight: "700" }),
    letterSpacing: 0
  }),
  touchTargets: Object.freeze({
    minimum: 44,
    comfortable: 48
  })
});

export type MobileTheme = typeof mobileTheme;
