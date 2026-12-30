"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, X } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { findPieces, matches, type SearchPiece } from "@/lib/search";

import { urlFor } from "@/sanity/lib/image";
import { money, cents } from "@/lib/commerce";
import Plate from "@/components/journal/Plate";
import type { Boutique } from "@/constants/boutique";
export default function SearchBar({ site }: { site: Boutique }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchPiece[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setFailed(false);
    fetch("/api/catalog", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(setItems)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [open, attempt]);
  const q = query.trim();
  const results = findPieces(items ?? [], q);
  const articles = site.stories
    .map((s, i) => ({ ...s, i }))
    .filter((s) =>
      matches([s.title, s.accent, s.category, s.intro].join(" "), q),
    );
  function close() {
    setOpen(false);
  }
  function change(value: string) {
    setQuery(value);
    input.current?.focus();
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (v) setQuery("");
      }}
    >
      <DialogTrigger aria-label="Search">
        <Search />
      </DialogTrigger>
      <DialogContent
        className="finder"
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          input.current?.focus();
        }}
      >
        <DialogTitle className="sr-only">Search {site.brand}</DialogTitle>
        <DialogDescription className="sr-only">
          Search products and journal stories. Use arrow keys to move through
          results.
        </DialogDescription>
        <div
          ref={content}
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            const nodes = Array.from(
              content.current!.querySelectorAll<HTMLElement>("input,a"),
            );
            const i = nodes.indexOf(e.target as HTMLElement);
            e.preventDefault();
            nodes[
              (i + (e.key === "ArrowDown" ? 1 : -1) + nodes.length) %
                nodes.length
            ].focus();
          }}
        >
          <form
            action="/shop"
            onSubmit={(event) => {
              event.preventDefault();
              close();
              router.push("/shop?q=" + encodeURIComponent(q));
            }}
          >
            <Search strokeWidth={1.35} />
            <input
              autoComplete="off"
              aria-label="Search products and stories"
              name="q"
              ref={input}
              placeholder="What are you looking for?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => change("")}
              >
                <X size={17} />
              </button>
            )}
            <button aria-label="See all results">
              <ArrowRight />
            </button>
          </form>
          <div className="findBody">
            <aside>
              <h3>Explore</h3>
              {["Shirt", "Shoes", "Jacket", "Watch"].map((t) => (
                <button key={t} onClick={() => change(t)}>
                  {t}
                </button>
              ))}
              {articles.length > 0 && (
                <>
                  <h3>From the journal</h3>
                  {articles.map((s) => (
                    <Link
                      href={"/journal/" + s.slug}
                      key={s.slug}
                      onClick={close}
                    >
                      <Plate story={s} />
                      <span>
                        {s.title} <em>{s.accent}</em>
                      </span>
                    </Link>
                  ))}
                </>
              )}
            </aside>
            <section>
              <h3 role="status">
                {!items && !failed
                  ? "Finding pieces…"
                  : q
                    ? results.length + " pieces"
                    : "Selected pieces"}
              </h3>
              {failed && !items ? (
                <button onClick={() => retry((x) => x + 1)}>
                  Could not load products. Try again ↻
                </button>
              ) : items && !results.length ? (
                <p>
                  No pieces match “{q}”. Try a shorter term or{" "}
                  <button className="underline" onClick={() => change("")}>
                    clear the search
                  </button>
                  .
                </p>
              ) : (
                <div className="findGrid">
                  {results.slice(0, 4).map((p) => (
                    <Link
                      onClick={close}
                      key={p._id}
                      href={"/shop/" + p.slug?.current}
                    >
                      <div>
                        {p.images?.[0] && (
                          <Image
                            unoptimized
                            fill
                            alt=""
                            src={urlFor(p.images[0])
                              .width(420)
                              .auto("format")
                              .url()}
                          />
                        )}
                      </div>
                      {p.name}
                      <small>
                        {cents(p) > 0 ? money(cents(p)) : "Unavailable"}
                      </small>
                    </Link>
                  ))}
                </div>
              )}
              <Link
                className="findAll"
                href={
                  q && results.length
                    ? "/shop?q=" + encodeURIComponent(q)
                    : "/shop"
                }
                onClick={close}
              >
                {q && results.length ? "See all results" : "Browse all pieces"}{" "}
                <ArrowRight size={17} />
              </Link>
            </section>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
