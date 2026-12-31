"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { Product } from "@sanity-types";
type Entry = { slug: string; name: string };
export default function Recent({ product }: { product: Product }) {
  const slug = product.slug?.current,
    name = product.name;
  const [items, setItems] = useState<Entry[]>([]);
  useEffect(() => {
    if (!slug || !name) return;
    try {
      const stored = JSON.parse(localStorage.getItem("fashila-recent") || "[]");
      const others: Entry[] = stored
        .filter(
          (x: Entry) =>
            typeof x?.slug === "string" &&
            typeof x.name === "string" &&
            x.slug !== slug,
        )
        .slice(0, 4);
      setItems(others);
      localStorage.setItem(
        "fashila-recent",
        JSON.stringify([{ slug, name }, ...others]),
      );
    } catch {
      /* Browsing should work without local storage. */
    }
  }, [slug, name]);
  return items.length ? (
    <aside>
      <h2>Recently viewed</h2>
      <div className="flex flex-wrap gap-5">
        {items.map((x) => (
          <Link
            key={x.slug}
            className="underline underline-offset-4"
            href={"/shop/" + encodeURIComponent(x.slug)}
          >
            {x.name} →
          </Link>
        ))}
      </div>
    </aside>
  ) : null;
}
