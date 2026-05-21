import { createDrainGuardApiServer } from "./server.js";
import { pathToFileURL } from "node:url";

export * from "./server.js";

const shouldStartServer = (): boolean => {
  const entry = process.argv[1];
  return typeof entry === "string" && import.meta.url === pathToFileURL(entry).href;
};

if (shouldStartServer()) {
  const host = process.env.DRAINGUARD_API_HOST ?? "127.0.0.1";
  const port = Number.parseInt(process.env.DRAINGUARD_API_PORT ?? "4100", 10);
  const server = createDrainGuardApiServer();

  await server.listen({ host, port });
  console.log(`DrainGuard local API listening on http://${host}:${port}`);
}
