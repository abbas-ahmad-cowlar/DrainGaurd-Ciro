import type { RuntimeSchema, ValidationIssue } from "../schema.js";
import { isRecord } from "../schema.js";
import type { IdPrefixType } from "../id-prefixes.js";
import { isIdForType } from "./id-validation.js";
import { isScore } from "./score-validation.js";
import { isUtcTimestamp } from "./timestamp-validation.js";

export type MutableIssues = ValidationIssue[];

export const addIssue = (issues: MutableIssues, path: string, code: string, message: string, received?: unknown): void => {
  issues.push({ path, code, message, received });
};

export const childPath = (path: string, key: string): string => `${path}.${key}`;

export const requireString = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): string | undefined => {
  const value = record[key];

  if (typeof value !== "string" || value.length === 0) {
    addIssue(issues, childPath(path, key), "invalid_string", `${key} must be a non-empty string`, value);
    return undefined;
  }

  return value;
};

export const optionalString = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): string | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireString(record, key, path, issues);
};

export const requireBoolean = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): boolean | undefined => {
  const value = record[key];

  if (typeof value !== "boolean") {
    addIssue(issues, childPath(path, key), "invalid_boolean", `${key} must be a boolean`, value);
    return undefined;
  }

  return value;
};

export const requireBooleanValue = (
  record: Record<string, unknown>,
  key: string,
  expected: boolean,
  path: string,
  issues: MutableIssues
): void => {
  const value = requireBoolean(record, key, path, issues);

  if (typeof value === "boolean" && value !== expected) {
    addIssue(issues, childPath(path, key), "invalid_boolean_value", `${key} must be ${String(expected)}`, value);
  }
};

export const optionalBoolean = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): boolean | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireBoolean(record, key, path, issues);
};

export const requireNumber = (
  record: Record<string, unknown>,
  key: string,
  path: string,
  issues: MutableIssues,
  minimum?: number
): number | undefined => {
  const value = record[key];

  if (typeof value !== "number" || Number.isNaN(value) || (minimum !== undefined && value < minimum)) {
    const suffix = minimum === undefined ? "" : ` greater than or equal to ${minimum}`;
    addIssue(issues, childPath(path, key), "invalid_number", `${key} must be a number${suffix}`, value);
    return undefined;
  }

  return value;
};

export const requireInteger = (
  record: Record<string, unknown>,
  key: string,
  path: string,
  issues: MutableIssues,
  minimum?: number
): number | undefined => {
  const value = record[key];

  if (typeof value !== "number" || !Number.isInteger(value) || (minimum !== undefined && value < minimum)) {
    const suffix = minimum === undefined ? "" : ` greater than or equal to ${minimum}`;
    addIssue(issues, childPath(path, key), "invalid_integer", `${key} must be an integer${suffix}`, value);
    return undefined;
  }

  return value;
};

export const requireScore = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): number | undefined => {
  const value = record[key];

  if (!isScore(value)) {
    addIssue(issues, childPath(path, key), "invalid_score", `${key} must be an integer from 0 to 100`, value);
    return undefined;
  }

  return value;
};

export const optionalScore = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): number | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireScore(record, key, path, issues);
};

export const requireTimestamp = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): string | undefined => {
  const value = record[key];

  if (!isUtcTimestamp(value)) {
    addIssue(issues, childPath(path, key), "invalid_timestamp", `${key} must be an ISO 8601 UTC timestamp ending with Z`, value);
    return undefined;
  }

  return value;
};

export const optionalTimestamp = (record: Record<string, unknown>, key: string, path: string, issues: MutableIssues): string | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireTimestamp(record, key, path, issues);
};

export const requireId = <TType extends IdPrefixType>(
  record: Record<string, unknown>,
  key: string,
  type: TType,
  path: string,
  issues: MutableIssues
): string | undefined => {
  const value = record[key];

  if (!isIdForType(value, type)) {
    addIssue(issues, childPath(path, key), "invalid_id", `${key} must start with the ${type} prefix`, value);
    return undefined;
  }

  return value;
};

export const optionalId = <TType extends IdPrefixType>(
  record: Record<string, unknown>,
  key: string,
  type: TType,
  path: string,
  issues: MutableIssues
): string | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireId(record, key, type, path, issues);
};

export const requireStringArray = (
  record: Record<string, unknown>,
  key: string,
  path: string,
  issues: MutableIssues,
  minimumLength = 0
): readonly string[] | undefined => {
  const value = record[key];

  if (!Array.isArray(value) || value.some((item) => typeof item !== "string") || value.length < minimumLength) {
    addIssue(issues, childPath(path, key), "invalid_string_array", `${key} must be a string array`, value);
    return undefined;
  }

  return value;
};

export const optionalStringArray = (
  record: Record<string, unknown>,
  key: string,
  path: string,
  issues: MutableIssues
): readonly string[] | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireStringArray(record, key, path, issues);
};

export const requireIdArray = <TType extends IdPrefixType>(
  record: Record<string, unknown>,
  key: string,
  type: TType,
  path: string,
  issues: MutableIssues,
  minimumLength = 0
): readonly string[] | undefined => {
  const value = requireStringArray(record, key, path, issues, minimumLength);
  if (!value) {
    return undefined;
  }

  for (const [index, item] of value.entries()) {
    if (!isIdForType(item, type)) {
      addIssue(issues, `${childPath(path, key)}[${index}]`, "invalid_id", `${key} entries must start with the ${type} prefix`, item);
    }
  }

  return value;
};

export const optionalIdArray = <TType extends IdPrefixType>(
  record: Record<string, unknown>,
  key: string,
  type: TType,
  path: string,
  issues: MutableIssues
): readonly string[] | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireIdArray(record, key, type, path, issues);
};

export const requireEnum = <T>(
  record: Record<string, unknown>,
  key: string,
  schema: RuntimeSchema<T>,
  path: string,
  issues: MutableIssues
): T | undefined => {
  const value = record[key];
  const result = schema.safeParse(value, childPath(path, key));

  if (!result.success) {
    issues.push(...result.issues);
    return undefined;
  }

  return result.data;
};

export const optionalEnum = <T>(
  record: Record<string, unknown>,
  key: string,
  schema: RuntimeSchema<T>,
  path: string,
  issues: MutableIssues
): T | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireEnum(record, key, schema, path, issues);
};

export const requireEnumArray = <T>(
  record: Record<string, unknown>,
  key: string,
  schema: RuntimeSchema<T>,
  path: string,
  issues: MutableIssues,
  minimumLength = 0
): readonly T[] | undefined => {
  const value = record[key];

  if (!Array.isArray(value) || value.length < minimumLength) {
    addIssue(issues, childPath(path, key), "invalid_array", `${key} must be an array`, value);
    return undefined;
  }

  const parsed: T[] = [];
  for (const [index, item] of value.entries()) {
    const result = schema.safeParse(item, `${childPath(path, key)}[${index}]`);
    if (!result.success) {
      issues.push(...result.issues);
    } else {
      parsed.push(result.data);
    }
  }

  return parsed;
};

export const optionalEnumArray = <T>(
  record: Record<string, unknown>,
  key: string,
  schema: RuntimeSchema<T>,
  path: string,
  issues: MutableIssues
): readonly T[] | undefined => {
  if (!(key in record)) {
    return undefined;
  }

  return requireEnumArray(record, key, schema, path, issues);
};

export const requireRecord = (
  record: Record<string, unknown>,
  key: string,
  path: string,
  issues: MutableIssues
): Record<string, unknown> | undefined => {
  const value = record[key];

  if (!isRecord(value)) {
    addIssue(issues, childPath(path, key), "invalid_object", `${key} must be an object`, value);
    return undefined;
  }

  return value;
};

export const requireRecordArray = (
  record: Record<string, unknown>,
  key: string,
  path: string,
  issues: MutableIssues,
  minimumLength = 0
): readonly Record<string, unknown>[] | undefined => {
  const value = record[key];

  if (!Array.isArray(value) || value.length < minimumLength || value.some((item) => !isRecord(item))) {
    addIssue(issues, childPath(path, key), "invalid_object_array", `${key} must be an object array`, value);
    return undefined;
  }

  return value as Record<string, unknown>[];
};
