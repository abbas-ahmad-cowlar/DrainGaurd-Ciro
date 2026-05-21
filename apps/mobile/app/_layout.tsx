import { Stack } from "expo-router";
import { createMobileNavigationShell } from "../src/lib/state/mobile-navigation-shell.js";
import { MobileResponderAppProvider } from "../src/runtime/MobileResponderAppProvider.js";

export const mobileNavigationShell = createMobileNavigationShell();

export default function MobileLayout() {
  return (
    <MobileResponderAppProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </MobileResponderAppProvider>
  );
}
