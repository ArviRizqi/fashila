"use client";
import { useState } from "react";
import type { Product } from "@sanity-types";
import ProductCard from "@/components/catalog/ProductCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
export default function ProductGrid({
  catalog,
  curated,
}: {
  catalog: Product[];
  curated: boolean;
}) {
  const [start, set] = useState(0);
  const pieces = curated
    ? catalog
    : [...catalog].sort(
        (a, b) => Number(!!b.isFeatured) - Number(!!a.isFeatured),
      );
  if (!pieces.length) return null;
  return (
    <section className="chapter" id="edit">
      <div className="chapterTitle">
        <h2>
          The <em>Boutique Edit</em>
        </h2>
        <div className="flex gap-2">
          {[-1, 1].map((step) => (
            <button
              key={step}
              className="round"
              aria-label={step === 1 ? "Next pieces" : "Previous pieces"}
              onClick={() =>
                set((start + step + pieces.length) % pieces.length)
              }
            >
              {step === 1 ? <ArrowRight /> : <ArrowLeft />}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {pieces
          .slice(start)
          .concat(pieces.slice(0, start))
          .slice(0, 4)
          .map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
      </div>
    </section>
  );
}
