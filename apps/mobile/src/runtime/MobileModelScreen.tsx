import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type Primitive = string | number | boolean | null | undefined;

export interface MobileModelScreenProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly model: unknown;
}

const humanize = (key: string): string =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const renderPrimitive = (value: Primitive): string => {
  if (value === null || value === undefined) {
    return "None";
  }
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }
  return String(value);
};

const isPrimitive = (value: unknown): value is Primitive =>
  value === null || value === undefined || ["string", "number", "boolean"].includes(typeof value);

const hiddenDemoKeys = new Set([
  "accessibilityLabel",
  "actionRefs",
  "evidenceAvailability",
  "finalReady",
  "kind",
  "labels",
  "ownershipStatus",
  "provenanceLabel",
  "preservesFormData",
  "scenarioStepId",
  "tone",
  "traceEventId",
  "traceRefs",
  "traceRefStatus",
  "triggersAcceptedRecovery"
]);

const shouldRenderKey = (key: string): boolean => !hiddenDemoKeys.has(key);

const renderValue = (key: string, value: unknown, depth = 0): React.ReactNode => {
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return (
        <View key={key} style={styles.row}>
          <Text style={styles.label}>{humanize(key)}</Text>
          <Text style={styles.value}>None</Text>
        </View>
      );
    }

    return (
      <View key={key} style={styles.group}>
        <Text style={styles.groupTitle}>{humanize(key)}</Text>
        {value.map((item, index) => (
          <View key={`${key}-${index}`} style={styles.nestedCard}>
            {renderValue(`${humanize(key)} ${index + 1}`, item, depth + 1)}
          </View>
        ))}
      </View>
    );
  }

  if (isPrimitive(value)) {
    return (
      <View key={key} style={styles.row}>
        <Text style={styles.label}>{humanize(key)}</Text>
        <Text style={styles.value}>{renderPrimitive(value)}</Text>
      </View>
    );
  }

  if (typeof value === "object") {
    const visibleEntries = Object.entries(value as Record<string, unknown>).filter(([childKey]) => shouldRenderKey(childKey));

    return (
      <View key={key} style={depth === 0 ? styles.card : styles.group}>
        {depth > 0 ? <Text style={styles.groupTitle}>{humanize(key)}</Text> : null}
        {visibleEntries.map(([childKey, childValue]) => renderValue(childKey, childValue, depth + 1))}
      </View>
    );
  }

  return null;
};

export default function MobileModelScreen({ title, subtitle, model }: MobileModelScreenProps) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.kicker}>DrainGuard CIRO</Text>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        <View style={styles.banner}>
          <Text style={styles.bannerText}>Synthetic demo data</Text>
        </View>
      </View>
      {renderValue("model", model)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#f5f7f7",
    flex: 1
  },
  content: {
    gap: 12,
    padding: 16,
    paddingBottom: 28
  },
  header: {
    backgroundColor: "#0f2f2e",
    borderRadius: 8,
    gap: 8,
    padding: 16
  },
  kicker: {
    color: "#9dd4cb",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase"
  },
  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800"
  },
  subtitle: {
    color: "#d6ebe7",
    fontSize: 14,
    lineHeight: 20
  },
  banner: {
    alignSelf: "flex-start",
    backgroundColor: "#d7f4ed",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  bannerText: {
    color: "#174b43",
    fontSize: 12,
    fontWeight: "800"
  },
  card: {
    backgroundColor: "#ffffff",
    borderColor: "#d8e0de",
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    padding: 12
  },
  nestedCard: {
    backgroundColor: "#f8fbfa",
    borderColor: "#e1e8e6",
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
    padding: 10
  },
  group: {
    gap: 6,
    marginTop: 4
  },
  groupTitle: {
    color: "#29413f",
    fontSize: 13,
    fontWeight: "800"
  },
  row: {
    borderBottomColor: "#edf2f0",
    borderBottomWidth: 1,
    gap: 3,
    paddingVertical: 6
  },
  label: {
    color: "#5f706d",
    fontSize: 12,
    fontWeight: "700"
  },
  value: {
    color: "#122624",
    fontSize: 14,
    lineHeight: 19
  }
});
