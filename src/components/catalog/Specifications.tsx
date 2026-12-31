import type { Product } from "@sanity-types";
import Link from "next/link";

function measure(name: string) {
  if (/belt/i.test(name))
    return "Measure from the buckle pin to the hole you use most.";
  if (/watch/i.test(name)) return "Measure your wrist where the strap sits.";
  if (/hat\b|hats/i.test(name))
    return "Measure around your head just above the ears.";
  if (/ear ?rings/i.test(name))
    return "Check the drop length and fastening before ordering.";
  if (/ring/i.test(name))
    return "Measure the inside diameter of a ring that fits.";
  if (/necklace/i.test(name))
    return "Compare the chain length with a necklace you own.";
  if (/shoe|loafer|heel/i.test(name))
    return "Measure both feet from heel to longest toe and use the longer length.";
  if (/skirt|pants/i.test(name))
    return "Compare waist, hip and length with a piece you own.";
  return "Compare chest width, shoulder width and length with a top laid flat.";
}

const stylingNotes: Record<string, string> = {
  "basic long sleeve":
    "Long sleeves make this a useful base layer. Pair it with high-waisted trousers or wear it under an open jacket.",
  "brown leather belt":
    "A brown belt to define the waist. Pair it with denim or match the tone to your shoes.",
  "woman peacoat jacket":
    "A peacoat silhouette for layering. Check the shoulder and chest measurements over your usual knitwear.",
  "man peacoat jacket":
    "A peacoat silhouette for layering over shirts or knits. Allow room at the shoulders when choosing a size.",
  "man denim shirt":
    "A denim shirt to wear on its own or as an open layer over a plain tee.",
  "woman crop top shirt":
    "A shortened hemline puts the focus on the waist. Pair with high-rise jeans or a skirt.",
  "long sleeve shirt":
    "A long-sleeved shirt to wear tucked into tailored trousers or loose over denim.",
  "woman black skirt":
    "A black skirt that pairs with a contrasting blouse or a tonal knit.",
  "men's bomber leather jacket":
    "A bomber-style outer layer. Pair with a simple tee and straight trousers.",
};
export default function Specifications({ product: p }: { product: Product }) {
  const text = [p.name, p.description].join(" ");
  const material = /leather/i.test(text)
    ? "Leather"
    : /denim/i.test(text)
      ? "Denim"
      : /flan+n?el/i.test(text)
        ? "Flannel"
        : null;
  const apparel = p.variant?.endsWith("clothes");
  const cut = /crop[- ]?top/i.test(text)
    ? "Cropped length"
    : /bomber/i.test(text)
      ? "Bomber silhouette"
      : /peacoat/i.test(text)
        ? "Peacoat silhouette"
        : null;
  const sizes = [...new Set(p.options?.map((v) => v.size))].join(" · ");
  const description = p.description?.trim();
  return (
    <section className="specs" aria-label="Product specifications">
      <dl>
        <div>
          <dt>Design</dt>
          <dd>
            {p.design ||
              stylingNotes[description?.toLowerCase() ?? ""] ||
              description ||
              p.name}
          </dd>
        </div>
        <div>
          <dt>Material & care</dt>
          <dd>
            {p.materials ||
              (material
                ? material + " (as listed). Composition and care not provided."
                : "Not specified by the boutique.")}
          </dd>
        </div>
        {(apparel || cut || p.cutting) && (
          <div>
            <dt>Cut & fit</dt>
            <dd>
              {p.cutting ||
                cut ||
                "Fit not specified. Confirm the cut before ordering."}
            </dd>
          </div>
        )}
        <div>
          <dt>{apparel || sizes ? "Size" : "Dimensions"}</dt>
          <dd>
            {sizes && <strong>{sizes}</strong>}
            {p.fitGuide ? (
              <p>{p.fitGuide}</p>
            ) : (
              <p>Measurements not listed. {measure(text)}</p>
            )}
            <Link href="/help#sizing">Size guide →</Link>
          </dd>
        </div>
      </dl>
    </section>
  );
}
