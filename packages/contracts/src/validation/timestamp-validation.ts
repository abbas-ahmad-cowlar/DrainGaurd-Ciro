const UTC_TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/;

const normalizeUtcTimestamp = (value: string): string => {
  const iso = new Date(value).toISOString();
  return value.includes(".") ? iso : iso.replace(".000Z", "Z");
};

export const isUtcTimestamp = (input: unknown): input is string => {
  if (typeof input !== "string" || !UTC_TIMESTAMP_PATTERN.test(input)) {
    return false;
  }

  const timestamp = Date.parse(input);
  return !Number.isNaN(timestamp) && normalizeUtcTimestamp(input) === input;
};

export const assertUtcTimestamp = (input: unknown, label = "timestamp"): string => {
  if (!isUtcTimestamp(input)) {
    throw new TypeError(`${label} must be an ISO 8601 UTC timestamp ending with Z`);
  }

  return input;
};
