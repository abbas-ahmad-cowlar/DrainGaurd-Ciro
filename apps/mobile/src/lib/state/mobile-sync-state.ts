import type { MobileSyncStatus } from "@drainguard/contracts";
import type { FieldVerificationReportDraft } from "../actions/mobile-write-boundary.js";

export interface MobileSyncStateModel {
  readonly status: Exclude<MobileSyncStatus, "synced">;
  readonly title: string;
  readonly summary: string;
  readonly draft: FieldVerificationReportDraft;
  readonly preservesDraft: true;
  readonly triggersAcceptedRecovery: false;
  readonly retryAvailable: boolean;
  readonly failureReason?: string;
}

const freezeDraft = (draft: FieldVerificationReportDraft): FieldVerificationReportDraft =>
  Object.freeze({
    ...draft,
    observations: Object.freeze({ ...draft.observations })
  });

export const createPendingSyncState = (
  draft: FieldVerificationReportDraft
): MobileSyncStateModel =>
  Object.freeze({
    status: "pending_sync" as const,
    title: "Report pending sync",
    summary: "Verification is saved locally and has not been accepted by the system yet.",
    draft: freezeDraft(draft),
    preservesDraft: true as const,
    triggersAcceptedRecovery: false as const,
    retryAvailable: true
  });

export const createFailedSyncState = (
  draft: FieldVerificationReportDraft,
  failureReason: string
): MobileSyncStateModel =>
  Object.freeze({
    status: "sync_failed" as const,
    title: "Verification could not sync",
    summary: "Saved locally for retry. Recovery remains blocked until sync succeeds and the report is accepted.",
    draft: freezeDraft(draft),
    preservesDraft: true as const,
    triggersAcceptedRecovery: false as const,
    retryAvailable: true,
    failureReason
  });
