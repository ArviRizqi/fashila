"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useReady } from "@/hooks/useReady";
import { cents, money, shipping } from "@/lib/commerce";
import { placeOrder } from "@/actions/orders";
export default function Basket({ checkout = false }: { checkout?: boolean }) {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCartStore();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const reference = useRef("");
  const count = cart.reduce((n, p) => n + p.quantity, 0);
  const subtotal = cart.reduce((s, p) => s + cents(p) * p.quantity, 0);
  if (!useReady()) return null;
  if (!cart.length)
    return (
      <section className="text-center py-24">
        <h1 className="text-2xl mb-4">Your cart is empty</h1>
        <Link href="/shop">Browse products →</Link>
      </section>
    );
  return (
    <section className="bag max-w-3xl mx-auto p-6 space-y-5">
      <h1 className="text-3xl font-bold">
        {checkout ? "Checkout" : "Shopping cart"}
      </h1>
      <div className="bagTitle">
        <span>
          Order details · {count} {count === 1 ? "item" : "items"}
        </span>
        <Link href="/shop">Continue shopping →</Link>
      </div>
      {cart.map((p) => (
        <div key={p._id} className="bagLine">
          <Link
            className="bagPhoto"
            href={"/shop/" + p.slug?.current}
            aria-label={"View " + p.name}
          >
            {p.images?.[0] ? (
              <Image
                unoptimized
                fill
                sizes="120px"
                src={urlFor(p.images[0]).width(320).auto("format").url()}
                alt={p.name ?? "Product"}
              />
            ) : (
              <span>Fashila</span>
            )}
          </Link>
          <div className="bagInfo">
            <Link href={"/shop/" + p.slug?.current}>
              {p.selection?.name ?? p.name}
            </Link>
            {p.selection ? (
              <p>
                Color: {p.selection.color} · Size: {p.selection.size}
              </p>
            ) : (
              !p._id.includes(":") && (
                <p>
                  {p.description &&
                  !p.name?.toLowerCase().includes(p.description.toLowerCase())
                    ? p.description + " · "
                    : ""}
                  Size not specified
                </p>
              )
            )}
            <p>
              {money(cents(p))} each × {p.quantity}
            </p>
            {!checkout && (
              <div className="flex items-center gap-3">
                <button
                  aria-label={"Decrease quantity of " + p.name}
                  disabled={p.quantity <= 1}
                  onClick={() => updateQuantity(p._id, p.quantity - 1)}
                >
                  −
                </button>
                {p.quantity}
                <button
                  aria-label={"Increase quantity of " + p.name}
                  disabled={p.quantity >= (p.stock ?? 0)}
                  onClick={() => updateQuantity(p._id, p.quantity + 1)}
                >
                  +
                </button>
                <button
                  className="text-sm underline"
                  onClick={() => removeFromCart(p._id)}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
          <strong className="lineAmount">{money(cents(p) * p.quantity)}</strong>
        </div>
      ))}
      <div className="bagSummary">
        <h2>Order summary</h2>
        <p>
          Subtotal <span>{money(subtotal)}</span>
        </p>
        <p>
          Shipping{" "}
          <span>{shipping(subtotal) ? money(shipping(subtotal)) : "Free"}</span>
        </p>
        <p>
          <strong>Total · USD</strong>
          <strong>{money(subtotal + shipping(subtotal))}</strong>
        </p>
        {shipping(subtotal) > 0 && (
          <small>Add {money(20000 - subtotal)} for free shipping.</small>
        )}
      </div>
      {!checkout ? (
        <Link
          href="/checkout"
          className="inline-block bg-dark-green text-white rounded-md px-5 py-3"
        >
          Checkout →
        </Link>
      ) : (
        <form
          className="grid gap-4 [&_input]:border [&_input]:p-3 [&_input]:rounded-md"
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            setBusy(true);
            setError("");
            try {
              reference.current ||= crypto.randomUUID();
              const result = await placeOrder(
                reference.current,
                cart.map((p) => ({
                  id: p._id,
                  qty: p.quantity,
                  unit: cents(p),
                })),
                new FormData(e.currentTarget),
              );
              if (result) {
                setError(result);
                setBusy(false);
                return;
              }
              clearCart();
              window.location.assign("/orders");
            } catch {
              setError(
                "Could not confirm your order. Check Orders before retrying.",
              );
              setBusy(false);
            }
          }}
        >
          <Link className="underline" href="/cart">
            Edit cart
          </Link>
          <h2 className="text-xl font-semibold">Delivery details</h2>
          <label htmlFor="recipient">Full name</label>
          <input
            id="recipient"
            required
            name="recipient"
            autoComplete="name"
            placeholder="Full name"
            minLength={2}
            maxLength={100}
          />
          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Phone number"
            maxLength={22}
          />
          <label htmlFor="address">Delivery address</label>
          <textarea
            id="address"
            className="border rounded-md p-3"
            required
            name="address"
            autoComplete="street-address"
            minLength={10}
            maxLength={500}
            placeholder="Street, city, province and postal code"
          />
          <p>
            <strong>Cash on delivery</strong> · Pay the total shown above when
            your order arrives.{" "}
            <Link className="underline" href="/help">
              Delivery & returns
            </Link>
          </p>
          <p>
            Guest orders are linked to this browser. Sign in before ordering for
            access on other devices.
          </p>
          {error && (
            <p role="alert" className="text-red-700">
              {error}
            </p>
          )}
          <button
            disabled={busy}
            className="bg-dark-green text-white rounded-md p-3"
          >
            {busy
              ? "Submitting…"
              : "Place order · " + money(subtotal + shipping(subtotal))}
          </button>
        </form>
      )}
    </section>
  );
}
