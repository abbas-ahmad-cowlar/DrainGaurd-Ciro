import type { ValidationIssue } from "../schema.js";

export const PROHIBITED_PERSONAL_DATA_PATTERNS = [
  { code: "phone_number", pattern: /(?:\+?\d[\s-]?){10,}/ },
  { code: "email_address", pattern: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i },
  { code: "social_handle", pattern: /(^|\s)@[A-Za-z0-9_]{3,}\b/ },
  { code: "private_address", pattern: /\b(?:house|home|flat|apartment|apt)\s*(?:no\.?\s*)?\d+[A-Za-z]?\b/i },
  { code: "patient_identifier", pattern: /\bpatient\s*(?:id|mrn|record)\s*[:#-]?\s*[A-Za-z0-9-]+\b/i }
] as const;

export type ProhibitedPersonalDataCode = (typeof PROHIBITED_PERSONAL_DATA_PATTERNS)[number]["code"];

export interface SyntheticSafetyIssue {
  readonly code: ProhibitedPersonalDataCode;
  readonly match: string;
}

export const findProhibitedPersonalData = (input: string): readonly SyntheticSafetyIssue[] => {
  const issues: SyntheticSafetyIssue[] = [];

  for (const { code, pattern } of PROHIBITED_PERSONAL_DATA_PATTERNS) {
    const match = input.match(pattern);
    if (match?.[0]) {
      issues.push({ code, match: match[0] });
    }
  }

  return issues;
};

export const hasProhibitedPersonalData = (input: string): boolean => findProhibitedPersonalData(input).length > 0;

export const assertNoProhibitedPersonalData = (input: string, label = "text"): string => {
  const issues = findProhibitedPersonalData(input);
  if (issues.length > 0) {
    throw new TypeError(`${label} contains prohibited personal data pattern: ${issues[0]?.code}`);
  }

  return input;
};

export const collectSyntheticSafetyIssues = (input: unknown, path = "fixture"): readonly ValidationIssue[] => {
  const issues: ValidationIssue[] = [];

  const visit = (value: unknown, currentPath: string): void => {
    if (typeof value === "string") {
      for (const issue of findProhibitedPersonalData(value)) {
        issues.push({
          path: currentPath,
          code: issue.code,
          message: "fixture text must not contain real personal data patterns",
          received: issue.match
        });
      }
      return;
    }

    if (Array.isArray(value)) {
      for (const [index, item] of value.entries()) {
        visit(item, `${currentPath}[${index}]`);
      }
      return;
    }

    if (typeof value === "object" && value !== null) {
      for (const [key, item] of Object.entries(value)) {
        visit(item, `${currentPath}.${key}`);
      }
    }
  };

  visit(input, path);
  return issues;
};
