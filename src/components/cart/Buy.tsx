"use client";
import { useReady } from "@/hooks/useReady";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useState } from "react";
import { saleItems, cents } from "@/lib/commerce";
import type { Product } from "@sanity-types";
export default function Buy({ product: p }: { product: Product }) {
  const ready = useReady();
  const { cart, addToCart, favorites, toggle } = useCartStore();
  const options = p.options ?? [];
  const colors = Array.from(new Set(options.map((v) => v.color)));
  const [color, setColor] = useState(
    options.find((v) => v.stock)?.color ?? colors[0],
  );
  const [key, select] = useState("");
  const index = options.findIndex((v) => v._key === key && v.color === color);
  const item = saleItems(p)[options.length ? index : 0];
  const qty = ready
    ? (cart.find((x) => x._id === item?._id)?.quantity ?? 0)
    : 0;
  const saved = ready && favorites.some((x) => x._id === p._id);
  const available = (item?.stock ?? 0) > 0 && cents(p) > 0;
  return (
    <div>
      {options.length > 0 && (
        <div className="choices">
          <fieldset>
            <legend>Color</legend>
            {colors.map((c) => (
              <button
                type="button"
                key={c}
                aria-pressed={color === c}
                onClick={() => {
                  setColor(c);
                  select("");
                }}
              >
                {c}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>Size</legend>
            {options
              .filter((v) => v.color === color)
              .map((v) => (
                <button
                  type="button"
                  key={v._key}
                  disabled={!v.stock}
                  aria-pressed={key === v._key}
                  onClick={() => select(v._key)}
                >
                  {v.size}
                  <small>
                    {v.stock === undefined
                      ? "Unconfirmed"
                      : v.stock
                        ? v.stock + " left"
                        : "Sold out"}
                  </small>
                </button>
              ))}
          </fieldset>
        </div>
      )}
      <p className="stockNote" role="status">
        <strong>Stock</strong>{" "}
        {p.stock === undefined
          ? "Unable to confirm stock"
          : item
            ? item.stock
              ? item.stock +
                " available" +
                (options.length
                  ? " · " + color + " / " + options[index].size
                  : "")
              : "Sold out"
            : p.stock + " total across all variants"}
      </p>
      <div className="purchase mt-3 flex flex-wrap items-center gap-2">
        <button
          className="rounded-md bg-dark-green text-white text-sm py-2 px-3 disabled:opacity-50"
          disabled={!ready || !available || qty >= (item?.stock ?? 0)}
          onClick={() =>
            addToCart(
              item,
              options[index]
                ? {
                    name: p.name,
                    color: options[index].color,
                    size: options[index].size,
                  }
                : undefined,
            )
          }
        >
          {p.stock === undefined
            ? "Stock unconfirmed"
            : !p.stock
              ? "Sold out"
              : !item
                ? "Select a size"
                : !available
                  ? "Unavailable"
                  : qty
                    ? "Add another"
                    : "Add to cart"}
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
    </div>
  );
}
