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
    "categories": categories[]->title
  }`;

  const raw = await client.fetch<Product>(query, { slug });
  const product = raw && (await available([raw]))[0];

  if (!product) {
    return (
      <Container>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Product Not Found
          </h1>
        </div>
      </Container>
    );
  }

  const price = cents(product);

  return (
    <Container>
      <div className="px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        <Gallery product={product} />
        <div className="flex flex-col self-center">
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <div className="mt-4 flex items-center gap-4">
            <span className="text-2xl font-bold text-gray-900">
              {price > 0 ? money(price) : "Unavailable"}
            </span>
            {!!product.discount && (
              <span className="text-lg text-gray-500 line-through">
                ${product.price}
              </span>
            )}
            {product.status && (
              <span className="bg-stone-100 text-stone-700 text-xs font-semibold px-2.5 py-0.5 rounded uppercase">
                {product.status}
              </span>
            )}
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-900">Description</h3>
            <div className="mt-2 text-gray-600 prose prose-sm">
              {product.description ? (
                <p>{product.description}</p>
              ) : (
                <p>No description provided.</p>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-gray-200 pt-6">
            <Buy product={product} />
          </div>

          <div className="mt-4 text-sm text-gray-500">
            {(product.stock ?? 0) > 0 ? (
              <span className="text-green-600 font-medium">
                {product.stock} in stock
              </span>
            ) : (
              <span className="text-red-600 font-medium">Out of stock</span>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
