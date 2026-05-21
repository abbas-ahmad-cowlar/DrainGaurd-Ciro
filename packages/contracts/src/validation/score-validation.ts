export const SCORE_MIN = 0;
export const SCORE_MAX = 100;

export const isScore = (input: unknown): input is number =>
  typeof input === "number" && Number.isInteger(input) && input >= SCORE_MIN && input <= SCORE_MAX;

export const assertScore = (input: unknown, label = "score"): number => {
  if (!isScore(input)) {
    throw new RangeError(`${label} must be an integer from ${SCORE_MIN} to ${SCORE_MAX}`);
  }

  return input;
};

export const clampScore = (input: number): number => Math.min(SCORE_MAX, Math.max(SCORE_MIN, Math.round(input)));
