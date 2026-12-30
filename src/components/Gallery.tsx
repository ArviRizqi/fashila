"use client";
import { useState } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import type { Product } from "../../sanity.types";
export default function Gallery({ product }: { product: Product }) {
  const [index, set] = useState(0);
  const [zoom, toggle] = useState(false);
  const photos = product.images ?? [];
  if (!photos.length) return <p>Image unavailable</p>;
  return (
    <div>
      <button
        aria-label="Zoom image"
        aria-pressed={zoom}
        className="gallery"
        onClick={() => toggle(!zoom)}
      >
        <Image
          unoptimized
          fill
          sizes="(max-width:700px) 95vw, 50vw"
          alt={product.name ?? "Product"}
          src={urlFor(photos[index])
            .width(1400)
            .auto("format")
            .quality(82)
            .url()}
        />
      </button>
      {photos.length > 1 && (
        <div className="flex gap-2 flex-wrap mt-3">
          {photos.map((photo, i) => (
            <button
              key={photo._key}
              aria-label={"Image " + (i + 1)}
              className={index === i ? "border border-black" : "opacity-60"}
              onClick={() => {
                set(i);
                toggle(false);
              }}
            >
              <Image
                unoptimized
                width={60}
                height={72}
                src={urlFor(photo)
                  .size(120, 144)
                  .auto("format")
                  .quality(82)
                  .url()}
                alt=""
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
