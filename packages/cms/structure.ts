import type { StructureResolver } from "sanity/structure";

/** Document types with exactly one document, edited in place. */
export const SINGLETONS = new Set(["about"]);

/** About first, as a single page to edit; then every other document type. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("About")
        .id("about")
        .child(S.document().schemaType("about").documentId("about")),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !SINGLETONS.has(item.getId() ?? ""),
      ),
    ]);
