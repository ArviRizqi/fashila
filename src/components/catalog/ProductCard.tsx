"use client";
import Image from "next/image";
import Link from "next/link";
import { Plus, Heart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Product } from "@sanity-types";
import { urlFor } from "@/sanity/lib/image";
import { money, cents } from "@/lib/commerce";
import { useCartStore } from "@/store/useCartStore";
import Buy from "@/components/cart/Buy";
import { useReady } from "@/hooks/useReady";
import Gallery from "@/components/catalog/Gallery";
export default function ProductCard({ product: p }: { product: Product }) {
  const url = "/shop/" + p.slug?.current;
  const ready = useReady();
  const saved =
    useCartStore((s) => s.favorites.some((x) => x._id === p._id)) && ready;
  const toggle = useCartStore((s) => s.toggle);
  const price = cents(p) > 0 ? money(cents(p)) : "Unavailable";
  return (
    <article className="piece">
      <div className="frame">
        <Link href={url}>
          {p.images?.[0] && (
            <Image
              unoptimized
              fill
              sizes="(max-width:768px) 50vw, 25vw"
              src={urlFor(p.images[0])
                .width(800)
                .auto("format")
                .quality(82)
                .url()}
              alt={p.name ?? "Product"}
            />
          )}
        </Link>
        <button
          className="save"
          aria-label="Save favorite"
          aria-pressed={saved}
          onClick={() => toggle(p)}
        >
          <Heart fill={saved ? "currentColor" : "none"} />
        </button>
        <Dialog>
          <DialogTrigger className="peek" aria-label={"Quick view " + p.name}>
            <Plus />
            <span>Quick view</span>
          </DialogTrigger>
          <DialogContent className="rounded-none sm:max-w-3xl sm:grid-cols-2 max-h-[90dvh] overflow-auto">
            <Gallery product={p} />
            <div className="self-center p-3">
              <DialogTitle className="display">{p.name}</DialogTitle>
              <p className="my-4">{price}</p>
              <DialogDescription>
                {p.description || "From the Fashila collection"}
              </DialogDescription>
              <Buy product={p} />
              <Link
                className="inline-block mt-6 underline underline-offset-4 text-sm"
                href={url}
              >
                View full details
              </Link>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Link href={url}>{p.name}</Link>
      <p>{price}</p>
    </article>
  );
}
