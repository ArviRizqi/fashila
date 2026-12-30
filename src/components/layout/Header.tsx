"use client";
import SearchBar from "@/components/catalog/SearchBar";
import Link from "next/link";
import {
  ClerkLoaded,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import { Menu, Heart, ShoppingBag, UserRound } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { useReady } from "@/hooks/useReady";
import { useCartStore } from "@/store/useCartStore";
const links = [
  ["Shop all", "/shop"],
  ["Collections", "/#collections"],
  ["Journal", "/#journal"],
  ["Orders", "/orders"],
];
import type { Boutique } from "@/constants/boutique";
export default function Header({ site }: { site: Boutique }) {
  const ready = useReady();
  const count = useCartStore((s) => s.getTotalItems());
  const saved = useCartStore((s) => s.favorites.length);
  return (
    <header className="mast">
      <nav>
        {links.map(([label, url]) => (
          <Link key={url} href={url}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="mini">
        <Dialog>
          <DialogTrigger aria-label="Menu">
            <Menu />
          </DialogTrigger>
          <DialogContent className="rounded-none">
            <DialogTitle className="brand">{site.brand}</DialogTitle>
            {[...links, ["Favorites", "/favorite"]].map(([label, url]) => (
              <DialogClose asChild key={url}>
                <Link className="border-b py-3" href={url}>
                  {label}
                </Link>
              </DialogClose>
            ))}
          </DialogContent>
        </Dialog>
      </div>
      <Link className="brand" href="/">
        {site.brand}
      </Link>
      <div className="tools">
        <SearchBar site={site} />
        <ClerkLoaded>
          <SignedOut>
            <SignInButton mode="modal">
              <button aria-label="Sign in">
                <UserRound />
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </ClerkLoaded>
        <Link href="/favorite" aria-label="Favorites">
          <Heart fill={ready && saved ? "currentColor" : "none"} />
        </Link>
        <Link href="/cart" aria-label="Shopping bag">
          <ShoppingBag />
          <span>({ready ? count : 0})</span>
        </Link>
      </div>
    </header>
  );
}
