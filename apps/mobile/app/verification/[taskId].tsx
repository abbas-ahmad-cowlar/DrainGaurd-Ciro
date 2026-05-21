import { VerificationRouteScreen as ConnectedVerificationRouteScreen } from "../../src/runtime/ConnectedResponderScreens.js";

export const verificationRoute = Object.freeze({
  name: "verification" as const,
  path: "/verification/[taskId]" as const,
  paramName: "taskId" as const
});

export default function VerificationRouteScreen() {
  return <ConnectedVerificationRouteScreen />;
}
