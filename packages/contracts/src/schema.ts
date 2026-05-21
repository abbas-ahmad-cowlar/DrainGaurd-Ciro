export interface ValidationIssue {
  readonly path: string;
  readonly code: string;
  readonly message: string;
  readonly received?: unknown;
}

export type ValidationResult<T> =
  | {
      readonly success: true;
      readonly data: T;
    }
  | {
      readonly success: false;
      readonly issues: readonly ValidationIssue[];
    };

export interface RuntimeSchema<T> {
  readonly name: string;
  readonly safeParse: (input: unknown, path?: string) => ValidationResult<T>;
  readonly parse: (input: unknown, path?: string) => T;
  readonly is: (input: unknown) => input is T;
}

export const validationSuccess = <T>(data: T): ValidationResult<T> => ({
  success: true,
  data
});

export const validationFailure = (issue: ValidationIssue): ValidationResult<never> => ({
  success: false,
  issues: [issue]
});

export const validationFailures = (issues: readonly ValidationIssue[]): ValidationResult<never> => ({
  success: false,
  issues
});

export const isRecord = (input: unknown): input is Record<string, unknown> =>
  typeof input === "object" && input !== null && !Array.isArray(input);

export const createObjectSchema = <T>(
  name: string,
  validate: (input: Record<string, unknown>, path: string) => readonly ValidationIssue[]
): RuntimeSchema<T> => {
  const safeParse = (input: unknown, path = name): ValidationResult<T> => {
    if (!isRecord(input)) {
      return validationFailure({
        path,
        code: "invalid_object",
        message: `${name} must be an object`,
        received: input
      });
    }

    const issues = validate(input, path);
    if (issues.length > 0) {
      return validationFailures(issues);
    }

    return validationSuccess(input as T);
  };

  return {
    name,
    safeParse,
    parse: (input: unknown, path?: string): T => {
      const result = safeParse(input, path);

      if (!result.success) {
        throw new TypeError(result.issues[0]?.message ?? `${name} validation failed`);
      }

      return result.data;
    },
    is: (input: unknown): input is T => safeParse(input).success
  };
};

export const createEnumSchema = <const Values extends readonly [string, ...string[]]>(
  name: string,
  values: Values
): RuntimeSchema<Values[number]> => {
  const allowedValues = new Set<string>(values);

  const safeParse = (input: unknown, path = name): ValidationResult<Values[number]> => {
    if (typeof input === "string" && allowedValues.has(input)) {
      return validationSuccess(input as Values[number]);
    }

    return validationFailure({
      path,
      code: "invalid_enum_value",
      message: `${name} must be one of: ${values.join(", ")}`,
      received: input
    });
  };

  return {
    name,
    safeParse,
    parse: (input: unknown, path?: string): Values[number] => {
      const result = safeParse(input, path);

      if (!result.success) {
        throw new TypeError(result.issues[0]?.message ?? `${name} validation failed`);
      }

      return result.data;
    },
    is: (input: unknown): input is Values[number] => safeParse(input).success
  };
};
