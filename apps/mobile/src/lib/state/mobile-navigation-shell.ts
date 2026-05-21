import {
  assertCanonicalIncidentId,
  assertCanonicalTaskId,
  type CanonicalIncidentId,
  type CanonicalTaskId
} from "../routing/mobile-route-ids.js";
import {
  setMobileUiSelection,
  type MobileLocalState
} from "./mobile-local-state.js";

export type MobileRouteName = "assignments" | "incident" | "verification" | "replan";

export interface MobileRouteDescriptor {
  readonly name: MobileRouteName;
  readonly path: "/" | "/incident/[incidentId]" | "/verification/[taskId]" | "/replan/[taskId]";
  readonly paramName: "incidentId" | "taskId" | null;
}

export interface MobileNavigationShell {
  readonly initialRoute: "/";
  readonly routes: readonly MobileRouteDescriptor[];
}

export type MobileNavigationTarget =
  | { readonly routeName: "assignments" }
  | { readonly routeName: "incident"; readonly incidentId: CanonicalIncidentId }
  | { readonly routeName: "verification"; readonly taskId: CanonicalTaskId }
  | { readonly routeName: "replan"; readonly taskId: CanonicalTaskId };

export const createMobileNavigationShell = (): MobileNavigationShell =>
  Object.freeze({
    initialRoute: "/",
    routes: Object.freeze([
      Object.freeze({ name: "assignments", path: "/", paramName: null }),
      Object.freeze({ name: "incident", path: "/incident/[incidentId]", paramName: "incidentId" }),
      Object.freeze({ name: "verification", path: "/verification/[taskId]", paramName: "taskId" }),
      Object.freeze({ name: "replan", path: "/replan/[taskId]", paramName: "taskId" })
    ])
  });

export const navigateMobileLocalState = (
  state: MobileLocalState,
  target: MobileNavigationTarget
): MobileLocalState => {
  if (target.routeName === "assignments") {
    return setMobileUiSelection(state, {
      selectedIncidentId: null,
      selectedTaskId: null
    });
  }

  if (target.routeName === "incident") {
    return setMobileUiSelection(state, {
      selectedIncidentId: assertCanonicalIncidentId(target.incidentId)
    });
  }

  return setMobileUiSelection(state, {
    selectedTaskId: assertCanonicalTaskId(target.taskId),
    selectedIncidentId: "inc_g10_water_001"
  });
};
