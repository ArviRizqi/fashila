import { getBoutique } from "@/sanity/lib/boutique";
import Issue from "@/components/home/Issue";
import Styling from "@/components/home/Styling";
import { available } from "@/lib/orders";
import { client } from "@/sanity/lib/client";
import type { Product } from "@sanity-types";
export const dynamic = "force-dynamic";
import React from "react";
import HomeBanner from "@/components/home/HomeBanner";

import ProductGrid from "@/components/home/ProductGrid";
const Home = async () => {
  const products = await available(
    await client.fetch<Product[]>(
      '*[_type=="product" && defined(slug.current)] | order(_createdAt desc)',
    ),
  );
  const site = await getBoutique();
  const featured = site.featured.flatMap((id) =>
    products.filter((p) => p._id === id),
  );
  return (
    <Issue site={site} key={site.stories.map((s) => s.slug).join(":")}>
      <HomeBanner site={site} />

      {site.showStyling && <Styling catalog={products} />}
      {site.showEdit && (
        <ProductGrid
          catalog={featured.length ? featured : products}
          curated={!!featured.length}
        />
      )}
    </Issue>
  );
};

export default Home;
