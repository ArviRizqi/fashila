import Link from "next/link";
export default function Footer() {
  return (
    <footer className="foot">
      <Link href="/" className="brand">
        Fashila
      </Link>
      <div>
        <Link href="/shop">Shop all</Link>
        <Link href="/favorite">Favorites</Link>
        <Link href="/cart">Shopping bag</Link>
        <Link href="/orders">Orders</Link>
      </div>
      <p>Cash on delivery · Free shipping from $200</p>
    </footer>
  );
}
