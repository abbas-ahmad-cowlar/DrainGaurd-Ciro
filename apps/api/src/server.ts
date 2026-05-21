import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { createGeminiReasoner, type AgentReasoningResult, type GeminiReasoner } from "./gemini.js";
import {
  createInMemoryDrainGuardStateStore,
  type DrainGuardSharedState,
  type DrainGuardStateStore
} from "./state.js";

export type { AgentReasoningResult, GeminiReasoner } from "./gemini.js";
export type { DrainGuardSharedState, DrainGuardStateStore } from "./state.js";
export { createInMemoryDrainGuardStateStore } from "./state.js";

export interface DrainGuardApiServer {
  readonly listen: (options: { readonly host: string; readonly port: number }) => Promise<void>;
  readonly close: () => Promise<void>;
  readonly address: () => AddressInfo | string | null;
}

export interface CreateDrainGuardApiServerOptions {
  readonly stateStore?: DrainGuardStateStore;
  readonly geminiReasoner?: GeminiReasoner;
}

interface ListenOptions {
  readonly host: string;
  readonly port: number;
}

const jsonHeaders = {
  "access-control-allow-headers": "content-type",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-origin": "*",
  "content-type": "application/json; charset=utf-8"
} as const;

const sendJson = (response: ServerResponse, statusCode: number, body: unknown): void => {
  response.writeHead(statusCode, jsonHeaders);
  response.end(JSON.stringify(body));
};

const readBody = async (request: IncomingMessage): Promise<unknown> =>
  new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    request.on("data", (chunk: Buffer) => {
      totalBytes += chunk.byteLength;
      if (totalBytes > 64_000) {
        reject(new Error("Request body is too large for the local scenario API."));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      if (chunks.length === 0) {
        resolve(undefined);
        return;
      }

      const rawBody = Buffer.concat(chunks).toString("utf8");
      if (!rawBody.trim()) {
        resolve(undefined);
        return;
      }

      try {
        resolve(JSON.parse(rawBody) as unknown);
      } catch {
        reject(new Error("Request body must be valid JSON."));
      }
    });
    request.on("error", reject);
  });

const routeNotFound = (response: ServerResponse): void =>
  sendJson(response, 404, {
    error: "not_found",
    message: "Unknown DrainGuard local API endpoint."
  });

const routeMethodNotAllowed = (response: ServerResponse): void =>
  sendJson(response, 405, {
    error: "method_not_allowed",
    message: "This endpoint does not support that HTTP method."
  });

const handleRequest = async (
  request: IncomingMessage,
  response: ServerResponse,
  stateStore: DrainGuardStateStore,
  geminiReasoner: GeminiReasoner
): Promise<void> => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, jsonHeaders);
    response.end();
    return;
  }

  const url = new URL(request.url ?? "/", "http://127.0.0.1");

  try {
    if (url.pathname === "/health") {
      if (request.method !== "GET") {
        routeMethodNotAllowed(response);
        return;
      }
      sendJson(response, 200, {
        ok: true,
        service: "drainguard-local-api",
        dataMode: "scenario"
      });
      return;
    }

    if (url.pathname === "/state") {
      if (request.method !== "GET") {
        routeMethodNotAllowed(response);
        return;
      }
      sendJson(response, 200, stateStore.getState());
      return;
    }

    if (url.pathname === "/scenario/advance") {
      if (request.method !== "POST") {
        routeMethodNotAllowed(response);
        return;
      }
      sendJson(response, 200, stateStore.advance());
      return;
    }

    if (url.pathname === "/scenario/reset") {
      if (request.method !== "POST") {
        routeMethodNotAllowed(response);
        return;
      }
      sendJson(response, 200, stateStore.reset());
      return;
    }

    if (url.pathname === "/mobile/verification") {
      if (request.method !== "POST") {
        routeMethodNotAllowed(response);
        return;
      }
      const body = await readBody(request);
      sendJson(response, 200, stateStore.applyMobileVerification(body));
      return;
    }

    if (url.pathname === "/agent/reason") {
      if (request.method !== "POST") {
        routeMethodNotAllowed(response);
        return;
      }
      const result: AgentReasoningResult = await geminiReasoner(stateStore.getState());
      const nextState: DrainGuardSharedState = stateStore.recordAgentReasoning(result);
      sendJson(response, 200, {
        latestGeminiReasoningResult: result,
        state: nextState
      });
      return;
    }

    routeNotFound(response);
  } catch (error) {
    sendJson(response, 500, {
      error: "local_api_error",
      message: error instanceof Error ? error.message : "Unknown local API error."
    });
  }
};

export const createDrainGuardApiServer = (
  options: CreateDrainGuardApiServerOptions = {}
): DrainGuardApiServer => {
  const stateStore = options.stateStore ?? createInMemoryDrainGuardStateStore();
  const geminiReasoner = options.geminiReasoner ?? createGeminiReasoner();
  const server: Server = createServer((request, response) => {
    void handleRequest(request, response, stateStore, geminiReasoner);
  });

  return Object.freeze({
    listen: ({ host, port }: ListenOptions) =>
      new Promise<void>((resolve, reject) => {
        server.once("error", reject);
        server.listen(port, host, () => {
          server.off("error", reject);
          resolve();
        });
      }),
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }
          resolve();
        });
      }),
    address: () => server.address()
  });
};
