import "server-only";
import { cache } from "react";
import { initialBoutique, type Boutique } from "@/constants/boutique";
import { client } from "./client";
const fallback: Boutique = { ...initialBoutique, featured: [] };
export const getBoutique = cache(async (): Promise<Boutique> => {
  const doc = await client
    .withConfig({ useCdn: false, perspective: "published" })
    .fetch<Boutique | null>(
      `*[_type=="boutique" && _id=="boutique"][0]{brand,tagline,description,footer,bannerLabel,journalLabel,showStyling,showEdit,
 "featured":featured[]._ref,collections[]{_key,name,label,"photo":image.asset->url},
 stories[]{_key,title,accent,category,slug,alt,collection,intro,cover,sections[]{_key,title,body},"photo":image.asset->url}}`,
      {},
      { next: { revalidate: 300 } },
    )
    .catch((error) => {
      console.error("Boutique unavailable", error);
      return null;
    });
  if (!doc) return fallback;
  return {
    ...fallback,
    ...Object.fromEntries(Object.entries(doc).filter(([, v]) => v != null)),
    featured: doc.featured ?? [],
    collections: doc.collections?.length
      ? doc.collections
      : fallback.collections,
    stories: doc.stories?.length ? doc.stories : fallback.stories,
  };
});
