import { codeInput } from "@sanity/code-input";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { schemaTypes } from "./schemaTypes";
import { SINGLETONS, structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "liamrdawson",

  projectId: "e63pgpnq",
  dataset: "production",

  plugins: [structureTool({ structure }), visionTool(), codeInput()],

  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "new document" menu…
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETONS.has(schemaType)),
  },

  document: {
    // …or deleted or duplicated.
    actions: (actions, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? actions.filter(
            ({ action }) =>
              action &&
              ["publish", "discardChanges", "restore"].includes(action),
          )
        : actions,
  },
});
