import Link from "next/link";
import { getBoutique } from "@/sanity/lib/boutique";
import Issue from "@/components/home/Issue";
import Styling from "@/components/home/Styling";
import { available } from "@/lib/orders";
import { client } from "@/sanity/lib/client";
import type { Product } from "@sanity-types";
export const dynamic = "force-dynamic";

import HomeBanner from "@/components/home/HomeBanner";

import ProductGrid from "@/components/home/ProductGrid";
const Home = async () => {
  const site = await getBoutique();
  const products = await available(
    await client
      .fetch<
        Product[]
      >('*[_type=="product" && defined(slug.current)] | order((_id in $featured) desc, _createdAt desc)[0...60]{_id,name,slug,images,price,discount,stock,options,variant,description,fitGuide,status}', { featured: site.featured }, { next: { revalidate: 60 } })
      .catch((error) => {
        console.error("Catalog unavailable", error);
        return [];
      }),
  );
  const featured = site.featured.flatMap((id) =>
    products.filter((p) => p._id === id),
  );
  return (
    <Issue site={site} key={site.stories.map((s) => s.slug).join(":")}>
      <HomeBanner site={site} />

      {site.showStyling && <Styling catalog={products} />}
      {products.length === 0 && (
        <p className="p-8 text-center">
          Products are temporarily unavailable.{" "}
          <Link href="/shop" className="underline">
            Try the shop
          </Link>
        </p>
      )}
      {products.length > 0 && site.showEdit && (
        <ProductGrid
          catalog={featured.length ? featured : products}
          curated={!!featured.length}
        />
      )}
    </Issue>
  );
};

export default Home;
