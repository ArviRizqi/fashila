"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { cents } from "@/lib/commerce";
import type { Product } from "../../sanity.types";
export function useReady() {
  const [ready, set] = useState(false);
  useEffect(() => set(true), []);
  return ready;
}
export default function Buy({ product: p }: { product: Product }) {
  const ready = useReady();
  const { cart, addToCart, favorites, toggle } = useCartStore();
  const qty = ready ? (cart.find((x) => x._id === p._id)?.quantity ?? 0) : 0;
  const saved = ready && favorites.some((x) => x._id === p._id);
  const available = (p.stock ?? 0) > 0 && cents(p) > 0;
  return (
    <div className="purchase mt-3 flex flex-wrap items-center gap-2">
      <button
        className="rounded-md bg-dark-green text-white text-sm py-2 px-3 disabled:opacity-50"
        disabled={!available || qty >= (p.stock ?? 0)}
        onClick={() => addToCart(p)}
      >
        {!available ? "Unavailable" : qty ? "Add another" : "Add to cart"}
      </button>
      <button
        aria-label="Save favorite"
        aria-pressed={saved}
        onClick={() => toggle(p)}
      >
        <Heart size={20} fill={saved ? "currentColor" : "none"} />
      </button>
      {qty > 0 && (
        <Link className="text-sm underline" href="/cart">
          {qty} in cart →
        </Link>
      )}
    </div>
  );
}
