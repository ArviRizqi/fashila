import { TrolleyIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Products",
  type: "document",
  icon: TrolleyIcon,
  fields: [
    defineField({
      name: "design",
      title: "Design details",
      type: "text",
      rows: 3,
    }),
    defineField({ name: "cutting", title: "Cut & silhouette", type: "string" }),
    defineField({
      name: "materials",
      title: "Materials & care",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "fitGuide",
      title: "Size & fit — measurements in cm",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "styling",
      title: "Complete the look",
      type: "array",
      of: [{ type: "reference", to: [{ type: "product" }] }],
      validation: (r) => r.unique().max(4),
    }),
    defineField({
      name: "options",
      title: "Stock by color and size",
      type: "array",
      description:
        "Replaces product stock. Enter opening quantities net of previous non-variant orders. Keep each row for the same SKU; set discontinued rows to zero.",
      of: [
        {
          type: "object",
          name: "choice",
          fields: [
            defineField({
              name: "color",
              type: "string",
              validation: (r) => r.required().regex(/^\S(.*\S)?$/),
            }),
            defineField({
              name: "size",
              type: "string",
              validation: (r) => r.required().regex(/^\S(.*\S)?$/),
            }),
            defineField({
              name: "stock",
              type: "number",
              validation: (r) => r.required().integer().min(0),
            }),
          ],
          preview: { select: { title: "color", subtitle: "size" } },
        },
      ],
      validation: (r) =>
        r.custom((rows) => {
          const pairs =
            rows?.map((row) => {
              const v = row as { color?: string; size?: string };
              return JSON.stringify([v.color, v.size]).toLowerCase();
            }) ?? [];
          return (
            new Set(pairs).size === pairs.length || "Duplicate color and size"
          );
        }),
    }),
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "images",
      title: "Product Images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "string",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "discount",
      title: "Discount",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "reference", to: { type: "category" } }],
    }),
    defineField({
      name: "stock",
      title: "Stock",
      type: "number",
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: "brand",
      title: "Brand",
      type: "reference",
      to: { type: "brand" },
    }),

    defineField({
      name: "status",
      title: "Product Status",
      type: "string",
      options: {
        list: [
          { title: "New", value: "new" },
          { title: "Hot", value: "hot" },
          { title: "Sale", value: "sale" },
        ],
      },
    }),
    defineField({
      name: "variant",
      title: "Product Type",
      type: "string",
      options: {
        list: [
          { title: "Woman Clothes", value: "woman-clothes" },
          { title: "Woman Shoes", value: "woman-shoes" },
          { title: "Man Clothes", value: "man-clothes" },
          { title: "Man Shoes", value: "man-shoes" },
          { title: "Accessories", value: "accessories" },
          { title: "Jewellery", value: "jewellery" },
          { title: "Others", value: "others" },
        ],
      },
    }),
    defineField({
      name: "isFeatured",
      title: "Featured Product",
      type: "boolean",
      description: "Toggle to Featured on or off",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "name",
      media: "images",
      subtitle: "price",
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      const image = media && media[0];
      return {
        title: title,
        subtitle: `$${subtitle}`,
        media: image,
      };
    },
  },
});
