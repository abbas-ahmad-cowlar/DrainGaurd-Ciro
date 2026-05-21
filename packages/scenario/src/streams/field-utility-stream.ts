import type { PrefixedId } from "@drainguard/contracts";
import {
  actionLedgerEntriesByIds,
  createMockStreamEmission,
  fieldVerificationReportsByIds,
  fieldVerificationTasksByIds,
  responderStatusUpdatesByIds,
  signalsByIds,
  type MockStreamEmission
} from "./stream-types.js";

export const emitFieldUtilityStream = (stepId: PrefixedId<"scenarioStep">): readonly MockStreamEmission[] => {
  switch (stepId) {
    case "step_007_utility_clue":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "field_utility",
          signals: signalsByIds(["sig_utility_leak_001"]),
          fieldVerificationTasks: fieldVerificationTasksByIds(["task_verify_g10_water_001"]),
          actionLedgerEntries: actionLedgerEntriesByIds(["act_verify_task_001", "act_alert_g10_stage_001"])
        })
      ];
    case "step_008_mobile_verification":
      return [
        createMockStreamEmission({
          scenarioStepId: stepId,
          streamId: "field_utility",
          signals: signalsByIds(["sig_field_verify_001"]),
          fieldVerificationReports: fieldVerificationReportsByIds(["vr_g10_water_001"]),
          responderStatusUpdates: responderStatusUpdatesByIds([
            "rsu_on_scene_001",
            "rsu_submitted_001"
          ]),
          actionLedgerEntries: actionLedgerEntriesByIds([
            "act_verify_submit_001",
            "act_utility_ticket_001",
            "act_alert_correct_001",
            "act_release_rescue_001",
            "act_reassign_utility_001",
            "act_retract_old_flood_alert_001"
          ])
        })
      ];
    default:
      return [];
  }
};
