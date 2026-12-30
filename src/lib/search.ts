import type { Product } from "../../sanity.types";
export type SearchPiece = Pick<
  Product,
  "_id" | "name" | "slug" | "variant" | "price" | "discount" | "images"
> & { labels?: string[] };
export function matches(text: string, query: string) {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const words = normalize(text).split(" ");
  return normalize(query)
    .split(" ")
    .every((part) => words.some((w) => w.startsWith(part)));
}
export function findPieces<T extends SearchPiece>(items: T[], query: string) {
  return items.filter((p) =>
    matches([p.name, p.variant, ...(p.labels ?? [])].join(" "), query),
  );
}
