import type { DashboardEvidenceData } from "../../lib/view-model/dashboard-view-model-adapter.js";

export interface SignalDecisionChainPanelProps {
  readonly data: DashboardEvidenceData;
}

const refLabel = (id: string | undefined, fallback: string): string => id ?? fallback;

export function SignalDecisionChainPanel({ data }: SignalDecisionChainPanelProps) {
  const firstSignal = data.signals.find((signal) => signal.id === "sig_g10_social_001");
  const cluster = data.signalClusters.find((candidate) => candidate.id === "clu_g10_water_001");
  const initialClassification = data.classifications.find((classification) => classification.id === "cls_g10_water_001");
  const verificationAction = data.actionLedgerEntries.find((action) => action.id === "act_verify_task_001");
  const report = data.fieldVerificationReports.find((candidate) => candidate.id === "vr_g10_water_001");
  const recoveryClassification = data.classifications.find((classification) => classification.id === "cls_g10_water_003");
  const recoveryAction = data.actionLedgerEntries.find((action) => action.id === "act_release_rescue_001");

  const chain = [
    {
      label: "Observe signal",
      ref: refLabel(firstSignal?.id, "sig_g10_social_001"),
      detail: firstSignal?.sourceLabel ?? "Synthetic citizen/social report"
    },
    {
      label: "Fuse cluster",
      ref: refLabel(cluster?.id, "clu_g10_water_001"),
      detail: "G-10 water accumulation cluster links social, weather, and traffic evidence."
    },
    {
      label: "Reason classification",
      ref: refLabel(initialClassification?.id, "cls_g10_water_001"),
      detail: "Initial probable urban flood keeps water_main_burst visible as a competing hypothesis."
    },
    {
      label: "Act on uncertainty",
      ref: refLabel(verificationAction?.id, "act_verify_task_001"),
      detail: verificationAction?.summary ?? "Create targeted mobile verification task."
    },
    {
      label: "Evaluate field report",
      ref: refLabel(report?.id, "vr_g10_water_001"),
      detail: "Accepted mobile report becomes high-credibility field evidence only when present."
    },
    {
      label: "Adapt response",
      ref: refLabel(recoveryClassification?.id, "cls_g10_water_003"),
      detail: `${recoveryClassification?.primaryType ?? "water_main_burst"} classification links to ${refLabel(recoveryAction?.id, "act_release_rescue_001")}.`
    }
  ];

  return (
    <section className="dg-panel" aria-label="Signal-to-decision chain">
      <p className="dg-eyebrow">Signal chain</p>
      <h2>Signal-to-decision chain</h2>
      <ol className="dg-chain">
        {chain.map((item) => (
          <li key={item.ref}>
            <span>{item.label}</span>
            <code>{item.ref}</code>
            <p>{item.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
