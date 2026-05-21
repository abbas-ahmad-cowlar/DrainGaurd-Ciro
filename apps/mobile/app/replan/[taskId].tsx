import { ReplanRouteScreen as ConnectedReplanRouteScreen } from "../../src/runtime/ConnectedResponderScreens.js";

export const replanRoute = Object.freeze({
  name: "replan" as const,
  path: "/replan/[taskId]" as const,
  paramName: "taskId" as const
});

export default function ReplanRouteScreen() {
  return <ConnectedReplanRouteScreen />;
}
