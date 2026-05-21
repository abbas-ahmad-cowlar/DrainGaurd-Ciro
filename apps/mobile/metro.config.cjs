const { getDefaultConfig } = require("expo/metro-config");
const fs = require("node:fs");
const path = require("node:path");

const config = getDefaultConfig(__dirname);
const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if ((moduleName.startsWith(".") || moduleName.startsWith("/")) && moduleName.endsWith(".js")) {
    const originDir = path.dirname(context.originModulePath);
    const withoutJs = path.resolve(originDir, moduleName.slice(0, -3));
    for (const ext of [".ts", ".tsx"]) {
      const candidate = `${withoutJs}${ext}`;
      if (fs.existsSync(candidate)) {
        return {
          filePath: candidate,
          type: "sourceFile"
        };
      }
    }
  }

  return defaultResolveRequest
    ? defaultResolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
