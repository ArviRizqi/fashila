import Link from "next/link";
import { findPieces } from "@/lib/search";
import { available } from "@/lib/orders";
import { client } from "@/sanity/lib/client";
import ProductCard from "@/components/catalog/ProductCard";
import type { Product } from "@sanity-types";
import { productType } from "@/constants/data";
export default async function Shop({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    q?: string;
    collection?: string;
    type?: string;
    deal?: string;
    sort?: string;
  }>;
}) {
  const {
    collection = "",
    page = "1",
    q = "",
    type = "",
    deal = "",
    sort = "",
  } = await searchParams;
  const groups: Record<string, string[]> = {
    Women: ["woman-clothes", "woman-shoes"],
    Men: ["man-clothes", "man-shoes"],
    Accessories: ["accessories", "jewellery"],
  };
  const variants = Object.hasOwn(groups, collection) ? groups[collection] : [];
  const catalog = await client.fetch<(Product & { labels: string[] })[]>(
    `*[_type=="product" && defined(slug.current) && (count($variants)==0 || variant in $variants) && ($type=="" || variant==$type) && ($deal!="1" || discount>0 || status=="hot")] | order(_createdAt desc){...,"labels":categories[]->title}`,
    { variants, type, deal },
  );
  const products = findPieces(catalog, String(q));
  if (sort === "price") products.sort((a, b) => cents(a) - cents(b));
  const pages = Math.max(1, Math.ceil(products.length / 24));
  const current = Math.min(pages, Math.max(1, parseInt(page, 10) || 1));
  const href = (n: number) =>
    "/shop?" +
    new URLSearchParams({ collection, q, type, deal, sort, page: String(n) });
  return (
    <section className="catalog max-w-screen-xl mx-auto p-6">
      <h1 className="font-bold text-3xl">
        {deal === "1" ? "Special prices" : collection || "The boutique"}
      </h1>
      <form
        action="/shop"
        className="flex flex-wrap gap-3 my-6 [&>*]:border [&>*]:rounded-md [&>*]:p-3"
      >
        <input
          id="search"
          className="flex-1 min-w-0"
          placeholder="Search products or categories"
          name="q"
          defaultValue={q}
        />
        {collection && (
          <input type="hidden" name="collection" value={collection} />
        )}
        {deal === "1" && <input type="hidden" name="deal" value="1" />}
        <select name="type" aria-label="Category" defaultValue={type}>
          {!collection && <option value="">All categories</option>}
          {collection && <option value="">All {collection}</option>}
          {productType
            .filter((t) => !variants.length || variants.includes(t.value))
            .map((t) => (
              <option key={t.value} value={t.value}>
                {t.title}
              </option>
            ))}
        </select>
        <select name="sort" aria-label="Sort" defaultValue={sort}>
          <option value="">Newest</option>
          <option value="price">Lowest price</option>
        </select>
        <button className="bg-dark-green text-white">Search</button>
      </form>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {(
          await available(products.slice((current - 1) * 24, current * 24))
        ).map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
        {!products.length && <p>No matching products.</p>}
      </div>
      {pages > 1 && (
        <nav
          aria-label="Catalog pages"
          className="flex justify-center gap-5 py-10"
        >
          {current > 1 && <Link href={href(current - 1)}>← Previous</Link>}
          <span>
            {current} / {pages}
          </span>
          {current < pages && <Link href={href(current + 1)}>Next →</Link>}
        </nav>
      )}
    </section>
  );
}
import { cents } from "@/lib/commerce";
