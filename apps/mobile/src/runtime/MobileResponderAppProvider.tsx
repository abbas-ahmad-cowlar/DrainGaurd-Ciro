import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import {
  DRAINGUARD_DEFAULT_API_BASE_URL,
  checkingConnection,
  createDrainGuardMobileApiClient,
  normalizeApiBaseUrl,
  type DrainGuardSharedState,
  type MobileApiConnectionResult,
  type MobileVerificationFormPayload
} from "../lib/api/drainguard-api.js";
import {
  buildPostSubmitResultModel,
  type PostSubmitResultModel
} from "../lib/view-model/connected-responder-view-model.js";

const RESPONDER_NAME_STORAGE_KEY = "drainguard.responderName";
const API_URL_STORAGE_KEY = "drainguard.apiBaseUrl";

export interface MobileResponderAppContextValue {
  readonly responderName: string | null;
  readonly apiBaseUrl: string;
  readonly connection: MobileApiConnectionResult;
  readonly state: DrainGuardSharedState | null;
  readonly lastSubmitResult: PostSubmitResultModel | null;
  readonly isRefreshing: boolean;
  readonly isSubmitting: boolean;
  readonly formError: string | null;
  readonly setResponderName: (name: string) => void;
  readonly saveApiBaseUrl: (url: string) => Promise<void>;
  readonly refreshState: () => Promise<void>;
  readonly submitVerification: (payload: MobileVerificationFormPayload) => Promise<void>;
}

const MobileResponderAppContext = createContext<MobileResponderAppContextValue | null>(null);

const readLocalValue = (key: string): string | null => {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
};

const writeLocalValue = (key: string, value: string): void => {
  try {
    globalThis.localStorage?.setItem(key, value);
  } catch {
    // Native builds can run without web localStorage. In-memory state still works.
  }
};

export function MobileResponderAppProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [apiBaseUrl, setApiBaseUrl] = useState(() => normalizeApiBaseUrl(readLocalValue(API_URL_STORAGE_KEY) ?? DRAINGUARD_DEFAULT_API_BASE_URL));
  const [responderName, setResponderNameState] = useState<string | null>(() => readLocalValue(RESPONDER_NAME_STORAGE_KEY));
  const [connection, setConnection] = useState<MobileApiConnectionResult>(() => checkingConnection());
  const [state, setState] = useState<DrainGuardSharedState | null>(null);
  const [lastSubmitResult, setLastSubmitResult] = useState<PostSubmitResultModel | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const refreshWithUrl = useCallback(async (baseUrl: string) => {
    const client = createDrainGuardMobileApiClient({ baseUrl });
    setIsRefreshing(true);
    setConnection(checkingConnection());
    setFormError(null);

    try {
      const health = await client.checkHealth();
      setConnection(health);
      if (health.status !== "connected") {
        setState(null);
        return;
      }

      const nextState = await client.getState();
      setState(nextState);
    } catch (error) {
      setState(null);
      setConnection({
        status: baseUrl === DRAINGUARD_DEFAULT_API_BASE_URL ? "api_offline" : "wrong_url",
        label: baseUrl === DRAINGUARD_DEFAULT_API_BASE_URL ? "API offline" : "Wrong URL / cannot reach command server",
        message:
          baseUrl === DRAINGUARD_DEFAULT_API_BASE_URL
            ? "API offline. Start the local DrainGuard command server."
            : "Wrong URL / cannot reach command server.",
        actionableHint:
          baseUrl === DRAINGUARD_DEFAULT_API_BASE_URL
            ? "Run npm run api:dev, then retry."
            : "Enter http://<laptop-ip>:4100 and retry."
      });
      setFormError(error instanceof Error ? error.message : "Could not load command state.");
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void refreshWithUrl(apiBaseUrl);
  }, [apiBaseUrl, refreshWithUrl]);

  const setResponderName = useCallback((name: string) => {
    const cleanName = name.trim();
    if (!cleanName) {
      return;
    }
    writeLocalValue(RESPONDER_NAME_STORAGE_KEY, cleanName);
    setResponderNameState(cleanName);
  }, []);

  const saveApiBaseUrl = useCallback(
    async (url: string) => {
      const nextUrl = normalizeApiBaseUrl(url);
      writeLocalValue(API_URL_STORAGE_KEY, nextUrl);
      setApiBaseUrl(nextUrl);
      await refreshWithUrl(nextUrl);
    },
    [refreshWithUrl]
  );

  const refreshState = useCallback(() => refreshWithUrl(apiBaseUrl), [apiBaseUrl, refreshWithUrl]);

  const submitVerification = useCallback(
    async (payload: MobileVerificationFormPayload) => {
      const beforeState = state;
      const client = createDrainGuardMobileApiClient({ baseUrl: apiBaseUrl });
      setIsSubmitting(true);
      setFormError(null);

      try {
        const nextState = await client.submitVerification(payload);
        setState(nextState);
        setConnection({
          status: "connected",
          label: "Connected",
          message: "Connected to the DrainGuard command server.",
          actionableHint: "Verification synced and command state updated."
        });
        setLastSubmitResult(buildPostSubmitResultModel({ beforeState, afterState: nextState }));
      } catch (error) {
        setFormError(error instanceof Error ? error.message : "Verification could not sync.");
        throw error;
      } finally {
        setIsSubmitting(false);
      }
    },
    [apiBaseUrl, state]
  );

  const value = useMemo(
    () => ({
      responderName,
      apiBaseUrl,
      connection,
      state,
      lastSubmitResult,
      isRefreshing,
      isSubmitting,
      formError,
      setResponderName,
      saveApiBaseUrl,
      refreshState,
      submitVerification
    }),
    [
      apiBaseUrl,
      connection,
      formError,
      isRefreshing,
      isSubmitting,
      lastSubmitResult,
      refreshState,
      responderName,
      saveApiBaseUrl,
      setResponderName,
      state,
      submitVerification
    ]
  );

  return <MobileResponderAppContext.Provider value={value}>{children}</MobileResponderAppContext.Provider>;
}

export const useMobileResponderApp = (): MobileResponderAppContextValue => {
  const value = useContext(MobileResponderAppContext);
  if (!value) {
    throw new Error("useMobileResponderApp must be used inside MobileResponderAppProvider.");
  }

  return value;
};
