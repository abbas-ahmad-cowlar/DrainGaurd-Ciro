import { IncidentRouteScreen as ConnectedIncidentRouteScreen } from "../../src/runtime/ConnectedResponderScreens.js";

export const incidentRoute = Object.freeze({
  name: "incident" as const,
  path: "/incident/[incidentId]" as const,
  paramName: "incidentId" as const
});

export default function IncidentRouteScreen() {
  return <ConnectedIncidentRouteScreen />;
}
