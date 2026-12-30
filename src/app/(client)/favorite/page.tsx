"use client";
import ProductCard from "@/components/catalog/ProductCard";
import { useReady } from "@/hooks/useReady";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";
export default function Favorites() {
  const items = useCartStore((s) => s.favorites);
  if (!useReady()) return null;
  return (
    <section className="max-w-screen-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Favorites</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
        {!items.length && (
          <Link href="/shop">No favorites yet. Browse products →</Link>
        )}
      </div>
    </section>
  );
}
