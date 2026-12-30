"use client";
import { useState } from "react";
import { Shuffle, RefreshCw } from "lucide-react";
import type { Product } from "@sanity-types";
import ProductCard from "@/components/catalog/ProductCard";
import { cents, money } from "@/lib/commerce";
const groups = [
  ["Clothing", "woman-clothes", "man-clothes"],
  ["Shoes", "woman-shoes", "man-shoes"],
  ["Accessories", "accessories", "jewellery"],
];
export default function Styling({ catalog }: { catalog: Product[] }) {
  const [indexes, set] = useState([0, 0, 0]);
  const racks = groups
    .map(([label, ...variants]) => ({
      label,
      items: catalog.filter(
        (p) =>
          variants.includes(p.variant ?? "") &&
          (p.stock ?? 0) > 0 &&
          cents(p) > 0,
      ),
    }))
    .filter((r) => r.items.length);
  const look = racks.map((r, i) => r.items[indexes[i] % r.items.length]);
  if (!look.length) return null;
  return (
    <section className="styling">
      <div>
        <p className="folio">Interactive / Styling room</p>
        <h2>
          Build <br />
          <em>a look</em>
        </h2>
        <p>Swap one piece at a time or shuffle the whole outfit.</p>
        <button
          className="inklink"
          onClick={() =>
            set(
              racks.map(
                (r, i) =>
                  (indexes[i] +
                    1 +
                    Math.floor(Math.random() * (r.items.length - 1))) %
                  r.items.length,
              ),
            )
          }
        >
          <Shuffle size={16} />
          Shuffle look
        </button>
        <p>Look total · {money(look.reduce((s, p) => s + cents(p), 0))}</p>
      </div>
      {racks.map(({ label, items }, i) => (
        <div key={label}>
          <button
            className="swap folio"
            disabled={items.length < 2}
            onClick={() => set(indexes.map((n, j) => (j === i ? n + 1 : n)))}
          >
            {label}
            <RefreshCw size={15} />
          </button>
          <ProductCard key={look[i]._id} product={look[i]} />
        </div>
      ))}
    </section>
  );
}
