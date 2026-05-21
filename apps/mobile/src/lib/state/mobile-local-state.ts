import type { FieldVerificationReport } from "@drainguard/contracts";
import type {
  FieldVerificationReportDraft,
  ResponderAllowedAction
} from "../actions/mobile-write-boundary.js";

export interface MobileResponderUiState {
  readonly selectedTaskId: string | null;
  readonly selectedIncidentId: string | null;
  readonly activeDraftId: string | null;
}

export interface ResponderStatusDraft {
  readonly taskId: string;
  readonly action: ResponderAllowedAction;
  readonly updatedAt: string;
  readonly reason: string;
}

export interface MobileLocalState {
  readonly ui: MobileResponderUiState;
  readonly statusDrafts: readonly ResponderStatusDraft[];
  readonly reportDrafts: readonly FieldVerificationReportDraft[];
  readonly statusSubmissions: readonly Record<string, unknown>[];
  readonly reportSubmissions: readonly FieldVerificationReport[];
}

const freezeState = (state: MobileLocalState): MobileLocalState =>
  Object.freeze({
    ui: Object.freeze({ ...state.ui }),
    statusDrafts: Object.freeze([...state.statusDrafts]),
    reportDrafts: Object.freeze([...state.reportDrafts]),
    statusSubmissions: Object.freeze([...state.statusSubmissions]),
    reportSubmissions: Object.freeze([...state.reportSubmissions])
  });

export const createInitialMobileLocalState = (): MobileLocalState =>
  freezeState({
    ui: {
      selectedTaskId: null,
      selectedIncidentId: null,
      activeDraftId: null
    },
    statusDrafts: [],
    reportDrafts: [],
    statusSubmissions: [],
    reportSubmissions: []
  });

export const saveStatusDraft = (state: MobileLocalState, draft: ResponderStatusDraft): MobileLocalState =>
  freezeState({
    ...state,
    statusDrafts: [...state.statusDrafts, Object.freeze({ ...draft })]
  });

export const saveReportDraft = (state: MobileLocalState, draft: FieldVerificationReportDraft): MobileLocalState =>
  freezeState({
    ...state,
    reportDrafts: [...state.reportDrafts, Object.freeze({ ...draft, observations: Object.freeze({ ...draft.observations }) })]
  });

export const setMobileUiSelection = (
  state: MobileLocalState,
  selection: Partial<MobileResponderUiState>
): MobileLocalState =>
  freezeState({
    ...state,
    ui: {
      ...state.ui,
      ...selection
    }
  });

export const recordFieldVerificationSubmission = (
  state: MobileLocalState,
  report: FieldVerificationReport
): MobileLocalState =>
  freezeState({
    ...state,
    reportSubmissions: [...state.reportSubmissions, report]
  });

export const selectAllowedLocalStateKeys = (_state: MobileLocalState): readonly string[] =>
  Object.freeze(["ui", "statusDrafts", "reportDrafts", "statusSubmissions", "reportSubmissions"]);
