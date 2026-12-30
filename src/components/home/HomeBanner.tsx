import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Boutique } from "@/constants/boutique";
export default function HomeBanner({ site }: { site: Boutique }) {
  return (
    <>
      <section className="chapter" id="collections">
        <div className="chapterTitle">
          <h2>
            Shop by <em>Collection</em>
          </h2>
          <Link href="/shop">
            View all <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="panels">
          {site.collections.map(({ name, label, photo }) => (
            <Link
              key={name}
              href={"/shop?collection=" + name}
              className="panel"
            >
              <Image
                src={photo ?? "/images/editorial/edits.png"}
                alt=""
                fill
                sizes="100vw"
                style={{
                  objectPosition: photo
                    ? "center"
                    : (
                        {
                          Women: "left",
                          Men: "center",
                          Accessories: "right",
                        } as Record<string, string>
                      )[name],
                }}
              />
              <span>
                {label}
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
