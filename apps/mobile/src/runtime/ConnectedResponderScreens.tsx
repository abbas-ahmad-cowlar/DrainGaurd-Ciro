import React, { useMemo, useState } from "react";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from "react-native";
import { mobileTheme } from "../theme/tokens.js";
import type { MobileVerificationFormPayload } from "../lib/api/drainguard-api.js";
import {
  MOBILE_SCENARIO_DISCLOSURE,
  buildConnectedAssignmentFeedModel,
  buildConnectedIncidentDetailModel,
  buildPostSubmitResultModel,
  type ConnectedAssignmentCardModel,
  type ConnectedConfidenceMeterModel
} from "../lib/view-model/connected-responder-view-model.js";
import { useMobileResponderApp } from "./MobileResponderAppProvider.js";

const CANONICAL_TASK_ID = "task_verify_g10_water_001";
const CANONICAL_INCIDENT_ID = "inc_g10_water_001";
const CANONICAL_RESPONDER_ID = "resp_field_01";

type RoadBlockage = MobileVerificationFormPayload["observations"]["roadBlockageLevel"];

function ScreenFrame({
  title,
  subtitle,
  children
}: Readonly<{ title: string; subtitle?: string; children: React.ReactNode }>) {
  const { connection, isRefreshing } = useMobileResponderApp();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <Text style={styles.brand}>DrainGuard CIRO</Text>
            <View style={[styles.connectionPill, connection.status === "connected" ? styles.connectionOk : styles.connectionBad]}>
              <Text style={styles.connectionPillText}>{connection.label}</Text>
            </View>
          </View>
          <Text style={styles.screenTitle}>{title}</Text>
          {subtitle ? <Text style={styles.screenSubtitle}>{subtitle}</Text> : null}
          <Text style={styles.disclosure}>{MOBILE_SCENARIO_DISCLOSURE}</Text>
          {isRefreshing ? <ActivityIndicator color={mobileTheme.colors.focus} style={styles.loading} /> : null}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

function PrimaryButton({
  label,
  onPress,
  disabled,
  tone = "primary"
}: Readonly<{ label: string; onPress: () => void; disabled?: boolean; tone?: "primary" | "secondary" }>) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        tone === "secondary" ? styles.secondaryButton : styles.primaryButton,
        disabled ? styles.buttonDisabled : null,
        pressed && !disabled ? styles.buttonPressed : null
      ]}
    >
      <Text style={[styles.buttonText, tone === "secondary" ? styles.secondaryButtonText : null]}>{label}</Text>
    </Pressable>
  );
}

function Panel({ children, tone = "surface" }: Readonly<{ children: React.ReactNode; tone?: "surface" | "warning" | "success" }>) {
  return <View style={[styles.panel, tone === "warning" ? styles.warningPanel : tone === "success" ? styles.successPanel : null]}>{children}</View>;
}

function ConnectionSettings() {
  const { apiBaseUrl, connection, saveApiBaseUrl, refreshState, isRefreshing } = useMobileResponderApp();
  const [draftUrl, setDraftUrl] = useState(apiBaseUrl);

  return (
    <Panel tone={connection.status === "connected" ? "surface" : "warning"}>
      <Text style={styles.panelLabel}>Command connection</Text>
      <Text style={styles.panelTitle}>{connection.message}</Text>
      <Text style={styles.helperText}>{connection.actionableHint}</Text>
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        inputMode="url"
        onChangeText={setDraftUrl}
        placeholder="http://<laptop-ip>:4100"
        style={styles.textInput}
        value={draftUrl}
      />
      <View style={styles.buttonRow}>
        <PrimaryButton disabled={isRefreshing} label="Save URL" onPress={() => void saveApiBaseUrl(draftUrl)} />
        <PrimaryButton disabled={isRefreshing} label="Retry" onPress={() => void refreshState()} tone="secondary" />
      </View>
    </Panel>
  );
}

function IdentityGate({ children }: Readonly<{ children: React.ReactNode }>) {
  const { responderName, setResponderName } = useMobileResponderApp();
  const [draftName, setDraftName] = useState("");

  if (responderName) {
    return <>{children}</>;
  }

  return (
    <ScreenFrame title="Responder sign-in" subtitle="Set a local responder identity for this device.">
      <ConnectionSettings />
      <Panel>
        <Text style={styles.panelLabel}>Local identity</Text>
        <Text style={styles.panelTitle}>Who is responding?</Text>
        <TextInput
          autoCapitalize="words"
          onChangeText={setDraftName}
          placeholder="Responder name"
          style={styles.textInput}
          value={draftName}
        />
        <PrimaryButton label="Continue" onPress={() => setResponderName(draftName || "Field responder")} />
      </Panel>
    </ScreenFrame>
  );
}

function ConfidenceMeter({ meter }: Readonly<{ meter: ConnectedConfidenceMeterModel }>) {
  const colorByTone = {
    flood: mobileTheme.semantic.flood,
    waterMain: mobileTheme.semantic.waterMain,
    heat: mobileTheme.semantic.heat
  } as const;

  return (
    <View style={styles.meterBlock}>
      <View style={styles.meterLabelRow}>
        <Text style={styles.meterLabel}>{meter.label}</Text>
        <Text style={styles.meterValue}>{meter.band}, {meter.score}%</Text>
      </View>
      <View style={styles.meterTrack}>
        <View style={[styles.meterFill, { width: `${Math.max(0, Math.min(100, meter.score))}%`, backgroundColor: colorByTone[meter.tone] }]} />
      </View>
    </View>
  );
}

function AssignmentCard({ card }: Readonly<{ card: ConnectedAssignmentCardModel }>) {
  const go = () => {
    if (card.route === "/") {
      return;
    }
    router.push(card.route);
  };

  return (
    <Panel tone={card.tone === "success" ? "success" : card.tone === "warning" ? "warning" : "surface"}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardStatus}>{card.statusLabel}</Text>
        <Text style={styles.cardTitle}>{card.title}</Text>
      </View>
      <Text style={styles.bodyText}>{card.summary}</Text>
      <PrimaryButton label={card.primaryActionLabel} onPress={go} />
    </Panel>
  );
}

export function AssignmentRouteScreen() {
  const { apiBaseUrl, connection, responderName, state, refreshState } = useMobileResponderApp();
  const model = useMemo(
    () => buildConnectedAssignmentFeedModel({ state, apiBaseUrl, connection, responderName }),
    [apiBaseUrl, connection, responderName, state]
  );

  return (
    <IdentityGate>
      <ScreenFrame title={model.headline} subtitle={responderName ? `${responderName} responder console` : undefined}>
        <ConnectionSettings />
        {model.activeIncident ? (
          <Panel>
            <Text style={styles.panelLabel}>Active incident</Text>
            <Text style={styles.panelTitle}>{model.activeIncident.title}</Text>
            <Text style={styles.helperText}>{model.activeIncident.location} - Primary: {model.activeIncident.primaryHypothesis}</Text>
            {model.activeIncident.confidenceMeters.slice(0, 2).map((meter) => (
              <ConfidenceMeter key={meter.label} meter={meter} />
            ))}
          </Panel>
        ) : (
          <Panel>
            <Text style={styles.panelLabel}>Assignment feed</Text>
            <Text style={styles.panelTitle}>No command state loaded</Text>
            <Text style={styles.helperText}>Connect to the local API to load assignments.</Text>
            <PrimaryButton label="Refresh state" onPress={() => void refreshState()} />
          </Panel>
        )}
        {model.cards.map((card) => (
          <AssignmentCard key={card.title} card={card} />
        ))}
        {model.heatContext ? (
          <Panel>
            <Text style={styles.panelLabel}>Heat context</Text>
            <Text style={styles.panelTitle}>{model.heatContext.title}</Text>
            <Text style={styles.bodyText}>{model.heatContext.summary}</Text>
          </Panel>
        ) : null}
      </ScreenFrame>
    </IdentityGate>
  );
}

export function IncidentRouteScreen() {
  const { state } = useMobileResponderApp();
  const model = useMemo(() => buildConnectedIncidentDetailModel({ state }), [state]);

  return (
    <ScreenFrame title={model.title} subtitle={model.location}>
      <ConnectionSettings />
      <Panel>
        <Text style={styles.panelLabel}>Current primary hypothesis</Text>
        <Text style={styles.panelTitle}>{model.primaryHypothesis}</Text>
        <Text style={styles.bodyText}>{model.currentAction}</Text>
      </Panel>
      <Panel>
        <Text style={styles.panelLabel}>Confidence</Text>
        {model.confidenceMeters.slice(0, 2).map((meter) => (
          <ConfidenceMeter key={meter.label} meter={meter} />
        ))}
      </Panel>
      {model.heatContext ? (
        <Panel>
          <Text style={styles.panelLabel}>Heat context</Text>
          <Text style={styles.panelTitle}>{model.heatContext.title}</Text>
          <Text style={styles.bodyText}>{model.heatContext.summary}</Text>
        </Panel>
      ) : null}
      <Panel>
        <Text style={styles.panelLabel}>Assigned resources</Text>
        {model.assignedResources.length === 0 ? <Text style={styles.bodyText}>Resources appear after command advances the scenario.</Text> : null}
        {model.assignedResources.map((resource) => (
          <View key={`${resource.label}-${resource.status}`} style={styles.resourceRow}>
            <View>
              <Text style={styles.resourceTitle}>{resource.label}</Text>
              <Text style={styles.helperText}>{resource.summary}</Text>
            </View>
            <Text style={styles.resourceMeta}>{resource.status} - {resource.etaLabel}</Text>
          </View>
        ))}
      </Panel>
      <PrimaryButton label="Start verification" onPress={() => router.push(`/verification/${CANONICAL_TASK_ID}`)} />
    </ScreenFrame>
  );
}

function NumberField({
  label,
  value,
  onChangeText
}: Readonly<{ label: string; value: string; onChangeText: (value: string) => void }>) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput inputMode="numeric" keyboardType="numeric" onChangeText={onChangeText} style={styles.textInput} value={value} />
    </View>
  );
}

function RoadBlockageControl({
  value,
  onChange
}: Readonly<{ value: RoadBlockage; onChange: (value: RoadBlockage) => void }>) {
  const options: readonly RoadBlockage[] = ["none", "partial", "full"];

  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>Road blockage</Text>
      <View style={styles.segmentedControl}>
        {options.map((option) => (
          <Pressable
            accessibilityRole="button"
            key={option}
            onPress={() => onChange(option)}
            style={[styles.segment, value === option ? styles.segmentSelected : null]}
          >
            <Text style={[styles.segmentText, value === option ? styles.segmentTextSelected : null]}>{option === "none" ? "None" : option === "partial" ? "Partial" : "Full"}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function VerificationRouteScreen() {
  const { formError, isSubmitting, submitVerification } = useMobileResponderApp();
  const [waterDepthCm, setWaterDepthCm] = useState("12");
  const [visiblePipeLeakage, setVisiblePipeLeakage] = useState(true);
  const [roadBlockageLevel, setRoadBlockageLevel] = useState<RoadBlockage>("partial");
  const [locationConfidenceScore, setLocationConfidenceScore] = useState("88");
  const [responderConfidenceScore, setResponderConfidenceScore] = useState("92");
  const [notes, setNotes] = useState("Shallow localized water near visible pipe leakage.");
  const [localError, setLocalError] = useState<string | null>(null);

  const submit = async () => {
    const depth = Number.parseInt(waterDepthCm, 10);
    const location = Number.parseInt(locationConfidenceScore, 10);
    const responder = Number.parseInt(responderConfidenceScore, 10);

    if (!Number.isFinite(depth) || depth < 0 || !Number.isFinite(location) || !Number.isFinite(responder)) {
      setLocalError("Enter valid numeric values before submitting.");
      return;
    }

    setLocalError(null);
    await submitVerification({
      taskId: CANONICAL_TASK_ID,
      incidentId: CANONICAL_INCIDENT_ID,
      responderId: CANONICAL_RESPONDER_ID,
      observations: {
        waterDepthCm: depth,
        visiblePipeLeakage,
        roadBlockageLevel,
        locationConfidenceScore: location,
        responderConfidenceScore: responder,
        notes: notes.trim() || undefined
      }
    });
    router.replace(`/replan/${CANONICAL_TASK_ID}`);
  };

  return (
    <ScreenFrame title="G-10 verification" subtitle="Confirm what is causing the water on site.">
      <ConnectionSettings />
      <Panel>
        <Text style={styles.panelLabel}>Field report</Text>
        <NumberField label="Water depth (cm)" onChangeText={setWaterDepthCm} value={waterDepthCm} />
        <View style={styles.switchRow}>
          <View>
            <Text style={styles.fieldLabel}>Visible pipe leakage</Text>
            <Text style={styles.helperText}>Turn on if water is visibly coming from a pipe or utility cut.</Text>
          </View>
          <Switch onValueChange={setVisiblePipeLeakage} value={visiblePipeLeakage} />
        </View>
        <RoadBlockageControl onChange={setRoadBlockageLevel} value={roadBlockageLevel} />
        <NumberField label="Location confidence" onChangeText={setLocationConfidenceScore} value={locationConfidenceScore} />
        <NumberField label="Responder confidence" onChangeText={setResponderConfidenceScore} value={responderConfidenceScore} />
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Short notes</Text>
          <TextInput multiline onChangeText={setNotes} style={[styles.textInput, styles.notesInput]} value={notes} />
        </View>
        {localError || formError ? <Text style={styles.errorText}>{localError ?? formError}</Text> : null}
        <PrimaryButton disabled={isSubmitting} label={isSubmitting ? "Submitting..." : "Submit report"} onPress={() => void submit()} />
      </Panel>
    </ScreenFrame>
  );
}

export function ReplanRouteScreen() {
  const { lastSubmitResult, state } = useMobileResponderApp();
  const result = useMemo(
    () => lastSubmitResult ?? (state ? buildPostSubmitResultModel({ beforeState: null, afterState: state }) : null),
    [lastSubmitResult, state]
  );

  return (
    <ScreenFrame title="Response plan updated" subtitle="Mobile verification changed command state.">
      <ConnectionSettings />
      {result ? (
        <>
          <Panel tone="success">
            <Text style={styles.panelLabel}>Confidence movement</Text>
            <Text style={styles.panelTitle}>{result.title}</Text>
            <Text style={styles.bodyText}>
              Flood {result.floodConfidence.before}% to {result.floodConfidence.after}% - Water-main {result.waterMainConfidence.before}% to {result.waterMainConfidence.after}%
            </Text>
          </Panel>
          {result.changes.map((change) => (
            <Panel key={change.title}>
              <Text style={styles.panelTitle}>{change.title}</Text>
              <Text style={styles.bodyText}>{change.summary}</Text>
            </Panel>
          ))}
        </>
      ) : (
        <Panel>
          <Text style={styles.panelTitle}>No submitted report yet</Text>
          <Text style={styles.bodyText}>Submit the verification form to see the updated response plan.</Text>
        </Panel>
      )}
      <PrimaryButton label="Back to assignments" onPress={() => router.push("/")} />
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: mobileTheme.colors.background,
    flex: 1
  },
  screen: {
    backgroundColor: mobileTheme.colors.background,
    flex: 1
  },
  content: {
    gap: mobileTheme.spacing.md,
    padding: mobileTheme.spacing.md,
    paddingBottom: 36
  },
  header: {
    gap: mobileTheme.spacing.sm,
    paddingVertical: mobileTheme.spacing.sm
  },
  headerTopRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  brand: {
    color: mobileTheme.colors.textSecondary,
    fontSize: 13,
    fontWeight: "700"
  },
  connectionPill: {
    borderRadius: mobileTheme.radii.control,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  connectionOk: {
    backgroundColor: "#DCFCE7"
  },
  connectionBad: {
    backgroundColor: "#FEF3C7"
  },
  connectionPillText: {
    color: mobileTheme.colors.textPrimary,
    fontSize: 12,
    fontWeight: "700"
  },
  screenTitle: {
    color: mobileTheme.colors.textPrimary,
    fontSize: mobileTheme.typography.screenTitle.size,
    fontWeight: "800",
    letterSpacing: 0,
    lineHeight: mobileTheme.typography.screenTitle.lineHeight
  },
  screenSubtitle: {
    color: mobileTheme.colors.textSecondary,
    fontSize: mobileTheme.typography.body.size,
    lineHeight: mobileTheme.typography.body.lineHeight
  },
  disclosure: {
    color: mobileTheme.colors.textSecondary,
    fontSize: mobileTheme.typography.metadata.size,
    fontWeight: "600"
  },
  loading: {
    alignSelf: "flex-start"
  },
  panel: {
    backgroundColor: mobileTheme.colors.surface,
    borderColor: mobileTheme.colors.border,
    borderRadius: mobileTheme.radii.card,
    borderWidth: 1,
    gap: mobileTheme.spacing.sm,
    padding: mobileTheme.spacing.md
  },
  warningPanel: {
    borderColor: "#F59E0B"
  },
  successPanel: {
    borderColor: "#86EFAC"
  },
  panelLabel: {
    color: mobileTheme.colors.textSecondary,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  panelTitle: {
    color: mobileTheme.colors.textPrimary,
    fontSize: mobileTheme.typography.title.size,
    fontWeight: "800",
    lineHeight: mobileTheme.typography.title.lineHeight
  },
  helperText: {
    color: mobileTheme.colors.textSecondary,
    fontSize: mobileTheme.typography.metadata.size,
    lineHeight: mobileTheme.typography.metadata.lineHeight
  },
  bodyText: {
    color: mobileTheme.colors.textPrimary,
    fontSize: mobileTheme.typography.body.size,
    lineHeight: mobileTheme.typography.body.lineHeight
  },
  textInput: {
    backgroundColor: "#FFFFFF",
    borderColor: mobileTheme.colors.border,
    borderRadius: mobileTheme.radii.control,
    borderWidth: 1,
    color: mobileTheme.colors.textPrimary,
    fontSize: 16,
    minHeight: mobileTheme.touchTargets.comfortable,
    paddingHorizontal: mobileTheme.spacing.sm,
    paddingVertical: 10
  },
  notesInput: {
    minHeight: 96,
    textAlignVertical: "top"
  },
  buttonRow: {
    flexDirection: "row",
    gap: mobileTheme.spacing.sm
  },
  button: {
    alignItems: "center",
    borderRadius: mobileTheme.radii.control,
    flexGrow: 1,
    justifyContent: "center",
    minHeight: mobileTheme.touchTargets.comfortable,
    paddingHorizontal: mobileTheme.spacing.md,
    paddingVertical: 12
  },
  primaryButton: {
    backgroundColor: mobileTheme.colors.focus
  },
  secondaryButton: {
    backgroundColor: "#EAF0F8"
  },
  buttonDisabled: {
    opacity: 0.55
  },
  buttonPressed: {
    opacity: 0.82
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: mobileTheme.typography.control.size,
    fontWeight: "800"
  },
  secondaryButtonText: {
    color: mobileTheme.colors.textPrimary
  },
  cardHeader: {
    gap: 4
  },
  cardStatus: {
    color: mobileTheme.colors.textSecondary,
    fontSize: 13,
    fontWeight: "700"
  },
  cardTitle: {
    color: mobileTheme.colors.textPrimary,
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 26
  },
  meterBlock: {
    gap: 7
  },
  meterLabelRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  meterLabel: {
    color: mobileTheme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "800"
  },
  meterValue: {
    color: mobileTheme.colors.textSecondary,
    fontSize: 14,
    fontWeight: "700"
  },
  meterTrack: {
    backgroundColor: "#E5EAF1",
    borderRadius: 999,
    height: 10,
    overflow: "hidden"
  },
  meterFill: {
    borderRadius: 999,
    height: 10
  },
  resourceRow: {
    borderTopColor: mobileTheme.colors.border,
    borderTopWidth: 1,
    gap: mobileTheme.spacing.xs,
    paddingTop: mobileTheme.spacing.sm
  },
  resourceTitle: {
    color: mobileTheme.colors.textPrimary,
    fontSize: 16,
    fontWeight: "800"
  },
  resourceMeta: {
    color: mobileTheme.colors.textSecondary,
    fontSize: 13,
    fontWeight: "700"
  },
  field: {
    gap: mobileTheme.spacing.xs
  },
  fieldLabel: {
    color: mobileTheme.colors.textPrimary,
    fontSize: 15,
    fontWeight: "800"
  },
  switchRow: {
    alignItems: "center",
    borderColor: mobileTheme.colors.border,
    borderRadius: mobileTheme.radii.card,
    borderWidth: 1,
    flexDirection: "row",
    gap: mobileTheme.spacing.sm,
    justifyContent: "space-between",
    minHeight: 64,
    padding: mobileTheme.spacing.sm
  },
  segmentedControl: {
    flexDirection: "row",
    gap: mobileTheme.spacing.xs
  },
  segment: {
    alignItems: "center",
    backgroundColor: "#EEF3F8",
    borderRadius: mobileTheme.radii.control,
    flex: 1,
    minHeight: mobileTheme.touchTargets.minimum,
    justifyContent: "center",
    paddingHorizontal: mobileTheme.spacing.sm
  },
  segmentSelected: {
    backgroundColor: mobileTheme.semantic.waterMain
  },
  segmentText: {
    color: mobileTheme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "800"
  },
  segmentTextSelected: {
    color: "#FFFFFF"
  },
  errorText: {
    color: mobileTheme.semantic.critical,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20
  }
});
