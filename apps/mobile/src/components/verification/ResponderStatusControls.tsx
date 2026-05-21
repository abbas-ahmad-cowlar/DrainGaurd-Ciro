import type { FieldVerificationTaskStatus } from "@drainguard/contracts";
import {
  RESPONDER_ALLOWED_ACTIONS,
  type ResponderAllowedAction
} from "../../lib/actions/mobile-write-boundary.js";

export interface ResponderStatusControlModel {
  readonly action: ResponderAllowedAction;
  readonly label: string;
  readonly createsBoundaryWrite: boolean;
}

export interface ResponderStatusControlsModel {
  readonly currentStatus: FieldVerificationTaskStatus;
  readonly controls: readonly ResponderStatusControlModel[];
}

const labels: Record<ResponderAllowedAction, string> = {
  en_route: "En route",
  on_scene: "On scene",
  unable_to_verify: "Unable to verify",
  delayed: "Delayed",
  save_draft: "Save draft",
  submit_report: "Submit report"
};

export const renderResponderStatusControls = (
  options: { readonly currentStatus: FieldVerificationTaskStatus }
): ResponderStatusControlsModel =>
  Object.freeze({
    currentStatus: options.currentStatus,
    controls: Object.freeze(
      RESPONDER_ALLOWED_ACTIONS.map((action) =>
        Object.freeze({
          action,
          label: labels[action],
          createsBoundaryWrite: action !== "save_draft"
        })
      )
    )
  });
