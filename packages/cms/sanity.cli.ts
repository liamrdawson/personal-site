import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "e63pgpnq",
    dataset: "production",
  },
  deployment: { autoUpdates: true },
  typegen: {
    path: "../site/src/**/*.{ts,tsx}",
    schema: "schema.json",
    generates: "../site/src/lib/sanity/sanity.types.ts",
    overloadClientMethods: true,
  },
});
