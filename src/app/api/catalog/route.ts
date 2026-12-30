import { client } from "@/sanity/lib/client";
import type { SearchPiece } from "@/lib/search";
export async function GET() {
  const pieces = await client.fetch<SearchPiece[]>(
    '*[_type=="product" && defined(slug.current)] | order(isFeatured desc,_createdAt desc){_id,name,slug,variant,price,discount,"images":images[0...1],"labels":categories[]->title}',
  );
  return Response.json(pieces, {
    headers: { "Cache-Control": "public, max-age=60" },
  });
}
