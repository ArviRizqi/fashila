import Specifications from "@/components/catalog/Specifications";
import Recent from "@/components/catalog/Recent";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/catalog/ProductCard";
import { available } from "@/lib/orders";
import React from "react";
import { client } from "@/sanity/lib/client";
import Gallery from "@/components/catalog/Gallery";

import Container from "@/components/layout/Container";
import type { Product } from "@sanity-types";
import Buy from "@/components/cart/Buy";
import { cents, money } from "@/lib/commerce";
export const dynamic = "force-dynamic";
export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const query = `*[_type == "product" && slug.current == $slug][0] {
    ...,
    "related": styling[]->
  }`;

  const raw = await client
    .withConfig({ useCdn: false })
    .fetch<Product & { related?: Product[] }>(
      query,
      {
        slug,
      },
      { cache: "no-store" },
    );
  if (!raw) notFound();
  const { related, ...base } = raw;
  const [product, ...looks] = await available<Product>([
    base,
    ...(related ?? []).filter((p) => p?.slug?.current && p._id !== base._id),
  ]);
  const price = cents(product);

  return (
    <Container>
      <section className="detail">
        <Link href="/shop" className="text-sm">
          ← Back to shop
        </Link>
        <div className="detailGrid">
          <Gallery product={product} />
          <div>
            <p className="eyebrow">
              Fashila / {product.status || "Collection"}
            </p>
            <h1>{product.name}</h1>
            <p className="text-xl">
              {price > 0 ? money(price) : "Unavailable"}{" "}
              {price > 0 && !!product.discount && (
                <del className="text-sm opacity-60">
                  {money(cents({ ...product, discount: 0 }))}
                </del>
              )}
            </p>
            <Specifications product={product} />
            <Buy key={slug} product={product} />
            <p className="my-5 text-sm">
              Cash on delivery · Free shipping from $200
            </p>

            <details>
              <summary>Delivery & returns</summary>
              <p>
                Shipping is $5 for orders below $200.{" "}
                <Link className="underline" href="/help">
                  Check delivery and return terms →
                </Link>
              </p>
            </details>
          </div>
        </div>
        {looks.length > 0 && (
          <>
            <h2>Complete the look</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {looks.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </>
        )}
        <Recent product={product} />
      </section>
    </Container>
  );
}
