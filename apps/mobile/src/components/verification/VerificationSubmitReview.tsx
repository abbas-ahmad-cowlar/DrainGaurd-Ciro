import type { FieldVerificationReportDraft } from "../../lib/actions/mobile-write-boundary.js";
import { createVerificationSubmissionReview } from "../../lib/actions/verification-submit-flow.js";

export const renderVerificationSubmitReview = (draft: FieldVerificationReportDraft) =>
  createVerificationSubmissionReview(draft);
