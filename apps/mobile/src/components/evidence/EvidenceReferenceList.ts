import type { PrefixedId } from "@drainguard/contracts";
import {
  createActionReferenceModels,
  createTraceReferenceModels,
  type ActionReferenceModel,
  type TraceReferenceModel
} from "../../lib/view-model/mobile-supporting-view-model.js";

export const renderEvidenceReferenceList = (
  ids: readonly PrefixedId<"agentTraceEvent">[]
): readonly TraceReferenceModel[] => createTraceReferenceModels(ids);

export const renderActionReferenceList = (
  ids: readonly PrefixedId<"actionLedgerEntry">[]
): readonly ActionReferenceModel[] => createActionReferenceModels(ids);
