"use client";
import { useRef, useState, useLayoutEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Asterisk } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Boutique } from "@/constants/boutique";
import Plate from "@/components/journal/Plate";
export default function Issue({
  children,
  site,
}: {
  children: React.ReactNode;
  site: Boutique;
}) {
  const stories = site.stories.filter((s) => s.cover);
  if (!stories.length) stories.push(site.stories[0]);
  const root = useRef<HTMLDivElement>(null);
  const [index, set] = useState(0);
  const story = stories[index % stories.length];
  const touch = useRef(0);
  function flip(step: number) {
    set((i) => (i + step + stories.length) % stories.length);
  }
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(root);
        const cover = {
          trigger: select(".cover")[0],
          start: "top top",
          end: "bottom top",
          scrub: 0.85,
        };
        gsap.to(select(".parallax"), {
          scale: 1.065,
          transformOrigin: "50% top",

          ease: "none",
          scrollTrigger: { ...cover },
        });
        gsap.to(select(".seal"), {
          rotation: 140,
          ease: "none",
          scrollTrigger: { ...cover },
        });
        // Trigger each card separately so wrapped rows reveal as they enter view.
        function reveal(selector: string, distance: number, stagger = 0) {
          select(selector).forEach((el, index) => {
            gsap.from(el, {
              y: distance,
              opacity: 0.35,
              delay: index * stagger,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: el, start: "top 94%", once: true },
            });
          });
        }
        reveal(".chapterTitle, .styling > div:first-child, .journal > h2", 14);
        reveal(".panel", 24, 0.08);
        reveal(".styling > div:not(:first-child)", 20, 0.08);
        reveal("#edit .piece", 20, 0.07);
        reveal(".journalRow", 16, 0.05);
      },
      root,
    );
    return () => media.revert();
  }, []);
  return (
    <div ref={root} className="issue">
      <section
        className="cover"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 75) flip(dx < 0 ? 1 : -1);
        }}
      >
        <div className="coverPhotos">
          <div className="parallax h-full">
            {stories.map((s, i) => (
              <div
                key={s.slug}
                aria-hidden={i !== index % stories.length}
                className="crop"
              >
                <Plate story={s} priority={i === 0} />
              </div>
            ))}
          </div>
        </div>
        <div className="copy" aria-live="polite">
          <div className="folio">
            {site.bannerLabel} <i /> {story.category}
          </div>
          <div key={index} className="headline">
            <h1>
              {story.title}
              <em>{story.accent}</em>
            </h1>
            <div className="storyActions">
              <Link
                className="shopStory"
                href={
                  "/shop?collection=" + encodeURIComponent(story.collection)
                }
              >
                Shop collection
              </Link>
              <Link className="inklink" href={"/journal/" + story.slug}>
                Read the story <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
        <div className="pagination">
          <button aria-label="Previous story" onClick={() => flip(-1)}>
            <ArrowLeft />
          </button>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <i style={{ width: ((index + 1) * 100) / stories.length + "%" }} />
          </div>
          {String(stories.length).padStart(2, "0")}
          <button aria-label="Next story" onClick={() => flip(1)}>
            <ArrowRight />
          </button>
        </div>
        <Link
          href="#collections"
          className="seal"
          aria-label="Shop collections"
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path
                id="orbit"
                d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0"
              />
            </defs>
            <text>
              <textPath href="#orbit" textLength="237">
                SHOP THE COLLECTIONS · {site.brand.toUpperCase()} ·{" "}
              </textPath>
            </text>
          </svg>
          <Asterisk strokeWidth={1} aria-hidden="true" />
        </Link>
      </section>
      {children}
      <section className="journal" id="journal">
        <p className="folio">{site.journalLabel}</p>
        <h2>
          Style <em>Journal</em>
        </h2>
        {site.stories.map((s, i) => (
          <Link className="journalRow" key={s.slug} href={"/journal/" + s.slug}>
            <span className="folio">{String(i + 1).padStart(2, "0")}</span>
            <Plate story={s} />
            <div>
              <small className="folio">{s.category}</small>
              <h3>
                {s.title} <em>{s.accent}</em>
              </h3>
            </div>
            <ArrowUpRight strokeWidth={1} />
          </Link>
        ))}
      </section>
    </div>
  );
}
