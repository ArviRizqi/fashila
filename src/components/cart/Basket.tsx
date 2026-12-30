"use client";
import { useState, useRef } from "react";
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
    <section className="max-w-3xl mx-auto p-6 space-y-5">
      <h1 className="text-3xl font-bold">
        {checkout ? "Checkout" : "Shopping cart"}
      </h1>
      {cart.map((p) => (
        <div
          key={p._id}
          className="flex flex-wrap items-center gap-4 border-b py-4"
        >
          <Link
            href={"/shop/" + p.slug?.current}
            className="flex-1 font-semibold"
          >
            {p.name}
          </Link>
          {checkout ? (
            <span>× {p.quantity}</span>
          ) : (
            <div className="flex items-center gap-3">
              <button
                aria-label="Decrease"
                disabled={p.quantity <= 1}
                onClick={() => updateQuantity(p._id, p.quantity - 1)}
              >
                −
              </button>
              {p.quantity}
              <button
                aria-label="Increase"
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
          <strong>{money(cents(p) * p.quantity)}</strong>
        </div>
      ))}
      <p>
        Subtotal: {money(subtotal)} · Shipping: {money(shipping(subtotal))}
      </p>
      <p className="text-xl font-bold">
        Total: {money(subtotal + shipping(subtotal))}
      </p>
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
          <input
            required
            name="recipient"
            autoComplete="name"
            placeholder="Full name"
            minLength={2}
            maxLength={100}
          />
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Phone number"
            maxLength={22}
          />
          <textarea
            className="border rounded-md p-3"
            required
            name="address"
            autoComplete="street-address"
            minLength={10}
            maxLength={500}
            placeholder="Street, city, province and postal code"
          />
          <p>
            Cash on delivery · Guest orders are linked to this browser. Sign in
            before ordering for access on other devices.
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
