import type { StructureResolver } from "sanity/structure";
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Boutique · Homepage & Journal")
        .child(S.document().schemaType("boutique").documentId("boutique")),
      ...S.documentTypeListItems().filter((i) => i.getId() !== "boutique"),
    ]);
