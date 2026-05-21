import type {
  MobileCausalityGuardrail,
  MobileVerificationQuality,
  DashboardEvidenceData
} from "../../lib/view-model/dashboard-view-model-adapter.js";
import { EmptyState } from "../shared/index.js";

export interface RecoveryEvidencePanelProps {
  readonly data: DashboardEvidenceData;
  readonly mobileCausality: MobileCausalityGuardrail;
  readonly verificationQuality?: MobileVerificationQuality;
}

const byId = <T extends { readonly id: string }>(items: readonly T[], id: string): T | undefined =>
  items.find((item) => item.id === id);

const refIds = (refs: readonly { readonly id: string }[]): string => refs.map((item) => item.id).join(", ");

export function RecoveryEvidencePanel({
  data,
  mobileCausality,
  verificationQuality = "accepted"
}: RecoveryEvidencePanelProps) {
  const recoveryEvidenceAvailable =
    verificationQuality === "accepted" &&
    (mobileCausality.status === "accepted_mobile_verification" || mobileCausality.status === "captured_replay_backup");

  if (!recoveryEvidenceAvailable) {
    return (
      <section className="dg-panel" aria-label="Recovery evidence">
        <p className="dg-eyebrow">Recovery evidence</p>
        <h2>Recovery evidence</h2>
        <EmptyState
          title={
            verificationQuality === "accepted"
              ? "Waiting for accepted mobile verification"
              : "Weak, failed, or incomplete verification keeps recovery limited"
          }
          detail={
            verificationQuality === "accepted"
              ? mobileCausality.summary
              : "Weak, failed, or incomplete verification keeps recovery limited and must not show likely or confirmed water-main recovery."
          }
          actionImpact="action affected: recovery display waits for field confirmation"
          safeNextStep="safe next step: complete mobile verification with accepted report quality"
        />
      </section>
    );
  }

  const report = byId(data.fieldVerificationReports, mobileCausality.fieldVerificationReportId ?? "vr_g10_water_001");
  const recoveryClassification = byId(data.classifications, "cls_g10_water_003");
  const previousClassification = byId(data.classifications, recoveryClassification?.previousClassificationId ?? "cls_g10_water_002");
  const alertCorrection = byId(data.actionLedgerEntries, "act_alert_correct_001");
  const utilityMessage = byId(data.stakeholderMessages, "msg_utility_001");
  const releaseAction = byId(data.actionLedgerEntries, "act_release_rescue_001");
  const reassignAction = byId(data.actionLedgerEntries, "act_reassign_utility_001");
  const commandMessage = byId(data.stakeholderMessages, "msg_command_001");
  const recoveryOutcome = data.phase6Outcomes.recovery;
  const isCapturedReplay = mobileCausality.status === "captured_replay_backup";

  return (
    <section className="dg-panel" aria-label="Recovery evidence">
      <p className="dg-eyebrow">Recovery evidence</p>
      <h2>{isCapturedReplay ? "Mobile verification recovery evidence" : "Mobile-caused recovery complete"}</h2>
      <p className="dg-panel-note">
        {isCapturedReplay
          ? "Accepted mobile verification shows the recovery state for demo continuity; the dashboard is displaying the result, not creating it."
          : "confirmed water-main burst recovery complete because the accepted mobile field report was present before dashboard recovery rendered."}
      </p>
      <dl className="dg-ref-list">
        <div>
          <dt>Mobile verification source label</dt>
          <dd>Phase 4 mobile responder evidence manifest</dd>
        </div>
        <div>
          <dt>Manifest path</dt>
          <dd>
            <code>evidence/demo/phase4_mobile_responder_evidence.md</code>
          </dd>
        </div>
        <div>
          <dt>Screenshot or recording note</dt>
          <dd>Mobile web replan evidence is available for the demo.</dd>
        </div>
        <div>
          <dt>Package recovery outcome</dt>
          <dd>
            <code>{recoveryOutcome.id}</code>; <code>{recoveryOutcome.ownershipReadiness.status}</code>; finalReady{" "}
            {String(recoveryOutcome.finalReady)}.
          </dd>
        </div>
        <div>
          <dt>Accepted report evidence summary</dt>
          <dd>
            accepted report <code>{recoveryOutcome.acceptedVerification.reportId ?? report?.id ?? "vr_g10_water_001"}</code>;
            water source {String(report?.observations.waterSource ?? "pipe_leakage")};
            visible pipe leakage {String(report?.observations.visiblePipeLeakage ?? true)}; responder confidence{" "}
            {recoveryOutcome.acceptedVerification.responderConfidenceScore ?? report?.responderConfidenceScore ?? 92}%.
          </dd>
        </div>
        <div>
          <dt>Mobile result ref</dt>
          <dd>
            <code>{mobileCausality.postSubmitResultRef}</code>
          </dd>
        </div>
        <div>
          <dt>classification shift</dt>
          <dd>
            probable {previousClassification?.primaryType ?? "urban_flood"} -&gt; confirmed{" "}
            {recoveryClassification?.primaryType ?? "water_main_burst"}; water-main confidence{" "}
            {recoveryOutcome.waterMainCorrection.afterWaterMainConfidenceScore}; flood confidence{" "}
            {recoveryOutcome.waterMainCorrection.afterFloodConfidenceScore}.
          </dd>
        </div>
        <div>
          <dt>alert correction</dt>
          <dd>
            {alertCorrection?.summary ?? "Correct the public draft from broad flood framing to localized water-main wording."} Ref{" "}
            <code>{alertCorrection?.id ?? "act_alert_correct_001"}</code>.
          </dd>
        </div>
        <div>
          <dt>utility message</dt>
          <dd>
            {utilityMessage?.title ?? "Utility repair escalation for G-10"}; trace <code>{utilityMessage?.traceEventId ?? "trace_recovery_001"}</code>.
          </dd>
        </div>
        <div>
          <dt>resource release/reassignment</dt>
          <dd>
            {releaseAction?.summary ?? "Release flood-oriented rescue capacity"}; {reassignAction?.summary ?? "Reallocate around utility repair while preserving heat response"}.
          </dd>
        </div>
        <div>
          <dt>heat support preservation</dt>
          <dd>{commandMessage?.body ?? "Heat support remains protected during G-10 recovery."}</dd>
        </div>
        <div>
          <dt>Trace/action refs</dt>
          <dd>
            traces <code>{refIds(recoveryOutcome.traceRefs)}</code>; actions <code>{refIds(recoveryOutcome.actionLedgerRefs)}</code>
          </dd>
        </div>
      </dl>
    </section>
  );
}
