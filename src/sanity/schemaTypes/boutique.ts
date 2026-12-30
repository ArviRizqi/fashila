import { defineField, defineType } from "sanity";
import { initialBoutique, collections } from "../../constants/boutique";
const text = (name: string) =>
  defineField({ name, type: "string", validation: (r) => r.required() });
const image = defineField({
  name: "image",
  type: "image",
  options: { hotspot: true },
  description:
    "Upload a portrait (4:5) to replace the default editorial photo.",
});
const group = (name: string) =>
  defineField({
    name,
    type: "string",
    options: { list: collections },
    validation: (r) => r.required(),
  });
export const boutique = defineType({
  name: "boutique",
  title: "Boutique",
  type: "document",
  initialValue: initialBoutique,
  groups: [
    { name: "identity", title: "Identity" },
    { name: "home", title: "Homepage" },
    { name: "editorial", title: "Journal & covers" },
  ],
  fields: [
    ...["brand", "tagline", "description", "footer"].map((name) => ({
      ...text(name),
      group: "identity",
    })),
    ...["bannerLabel", "journalLabel"].map((name) => ({
      ...text(name),
      group: "home",
    })),
    ...["showStyling", "showEdit"].map((name) =>
      defineField({ name, type: "boolean", group: "home" }),
    ),
    defineField({
      name: "featured",
      group: "home",
      type: "array",
      description:
        "Product order in The Boutique Edit. Leave empty for automatic selection.",
      of: [{ type: "reference", to: [{ type: "product" }] }],
      validation: (r) => r.unique(),
    }),
    defineField({
      name: "collections",
      group: "home",
      type: "array",
      of: [
        {
          type: "object",
          name: "collectionTile",
          fields: [group("name"), text("label"), image],
          preview: { select: { title: "label", media: "image" } },
        },
      ],
      validation: (r) =>
        r
          .required()
          .length(3)
          .custom(
            (items) =>
              !items ||
              new Set(items.map((i) => (i as { name: string }).name)).size ===
                3 ||
              "Select each collection once",
          ),
    }),
    defineField({
      name: "stories",
      type: "array",
      group: "editorial",
      description:
        "Drag to reorder. Stories marked Cover appear on the homepage banner.",
      of: [
        {
          name: "journalEntry",
          type: "object",
          fields: [
            defineField({
              name: "slug",
              type: "string",
              validation: (r) => r.required().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
            }),
            text("title"),
            text("accent"),
            text("category"),
            group("collection"),
            text("alt"),
            image,
            defineField({ name: "cover", type: "boolean", initialValue: true }),
            defineField({
              name: "intro",
              type: "text",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "sections",
              type: "array",
              of: [
                {
                  name: "journalSection",
                  type: "object",
                  fields: [
                    text("title"),
                    defineField({
                      name: "body",
                      type: "text",
                      validation: (r) => r.required(),
                    }),
                  ],
                },
              ],
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "accent", media: "image" },
          },
        },
      ],
      validation: (r) =>
        r
          .required()
          .min(1)
          .custom((items) => {
            const list = (items ?? []) as { slug: string; cover?: boolean }[];
            if (!list.some((s) => s.cover)) return "Choose at least one cover";
            return (
              new Set(list.map((s) => s.slug)).size === list.length ||
              "Use unique story slugs"
            );
          }),
    }),
  ],
  preview: { select: { title: "brand" } },
});
