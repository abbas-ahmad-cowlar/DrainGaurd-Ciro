import { AssignmentRouteScreen as ConnectedAssignmentRouteScreen } from "../src/runtime/ConnectedResponderScreens.js";

export const assignmentRoute = Object.freeze({
  name: "assignments" as const,
  path: "/" as const,
  paramName: null
});

export default function AssignmentRouteScreen() {
  return <ConnectedAssignmentRouteScreen />;
}
