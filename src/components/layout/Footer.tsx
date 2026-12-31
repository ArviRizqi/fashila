import Link from "next/link";
import type { Boutique } from "@/constants/boutique";
export default function Footer({ site }: { site: Boutique }) {
  return (
    <footer className="foot">
      <Link href="/" className="brand">
        {site.brand}
      </Link>
      <div>
        <Link href="/shop">Shop all</Link>
        <Link href="/favorite">Favorites</Link>
        <Link href="/cart">Shopping bag</Link>
        <Link href="/help">Shopping Guide</Link>
        <Link href="/orders">Orders</Link>
      </div>
      <p>{site.footer}</p>
    </footer>
  );
}
