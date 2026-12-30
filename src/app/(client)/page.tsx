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
  const products = available(
    await client.fetch<Product[]>(
      '*[_type=="product" && defined(slug.current)] | order(_createdAt desc)',
    ),
  );
  return (
    <Issue>
      <HomeBanner />

      <Styling catalog={products} />
      <ProductGrid catalog={products} />
    </Issue>
  );
};

export default Home;
