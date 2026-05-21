export const CANONICAL_INCIDENT_ID = "inc_g10_water_001" as const;
export const CANONICAL_TASK_ID = "task_verify_g10_water_001" as const;
export const CANONICAL_RESPONDER_ID = "resp_field_01" as const;

export type CanonicalIncidentId = typeof CANONICAL_INCIDENT_ID;
export type CanonicalTaskId = typeof CANONICAL_TASK_ID;
export type CanonicalResponderId = typeof CANONICAL_RESPONDER_ID;

export const assertCanonicalIncidentId = (incidentId: string): CanonicalIncidentId => {
  if (incidentId !== CANONICAL_INCIDENT_ID) {
    throw new RangeError(`Mobile core loop only supports canonical incident id ${CANONICAL_INCIDENT_ID}.`);
  }

  return CANONICAL_INCIDENT_ID;
};

export const assertCanonicalTaskId = (taskId: string): CanonicalTaskId => {
  if (taskId !== CANONICAL_TASK_ID) {
    throw new RangeError(`Mobile core loop only supports canonical task id ${CANONICAL_TASK_ID}.`);
  }

  return CANONICAL_TASK_ID;
};
