import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function HomeBanner() {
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
          {["Women", "Men", "Accessories"].map((name, i) => (
            <Link
              key={name}
              href={"/shop?collection=" + name}
              className="panel"
            >
              <Image
                src="/images/editorial/edits.png"
                alt=""
                fill
                sizes="100vw"
                style={{ objectPosition: ["left", "center", "right"][i] }}
              />
              <span>
                {name}
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
