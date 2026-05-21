export interface NoToolCallReasonValidation {
  readonly success: boolean;
  readonly reason?: string;
}

const BROAD_REASON_PATTERNS = [
  /\bnot needed\b/i,
  /\bno tool available\b/i,
  /\bno tools? available\b/i,
  /\bnone\b/i,
  /\bn\/a\b/i,
  /\bnot applicable\b/i,
  /\bunnecessary\b/i
];

const PRECISE_OBSERVATION_PATTERN = /\b(observed|evaluated|reviewed|reasoned|summarized)\b/i;
const NO_STATE_CHANGE_PATTERN = /\bno state change\b|\bwithout (creating|updating|changing|writing)\b/i;
const EXISTING_REFS_PATTERN = /\bexisting\b|\brefs?\b|\bobject refs?\b/i;

export const validateNoToolCallReason = (reason: string | undefined): NoToolCallReasonValidation => {
  const trimmed = reason?.trim();

  if (!trimmed) {
    return { success: false, reason: "noToolCallReason is required for no-tool reasoning/evaluation cases." };
  }

  if (BROAD_REASON_PATTERNS.some((pattern) => pattern.test(trimmed))) {
    return { success: false, reason: "noToolCallReason must not be broad or evasive." };
  }

  if (!PRECISE_OBSERVATION_PATTERN.test(trimmed) || !NO_STATE_CHANGE_PATTERN.test(trimmed) || !EXISTING_REFS_PATTERN.test(trimmed)) {
    return {
      success: false,
      reason:
        "noToolCallReason must explain that existing object refs were only observed/evaluated and no state change or external action occurred."
    };
  }

  return { success: true };
};

export const assertValidNoToolCallReason = (reason: string | undefined): void => {
  const result = validateNoToolCallReason(reason);

  if (!result.success) {
    throw new Error(result.reason ?? "Invalid noToolCallReason.");
  }
};
