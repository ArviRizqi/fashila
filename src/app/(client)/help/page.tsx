import Link from "next/link";
import { money, shipping } from "@/lib/commerce";
export default function Help() {
  return (
    <section className="service mx-auto max-w-2xl px-6 py-16">
      <p>FASHILA / CLIENT CARE</p>
      <h1>Shopping guide</h1>
      <h2>Delivery & payment</h2>
      <p>
        Shipping is {money(shipping(0))} below {money(20000)} and free from{" "}
        {money(20000)}. Pay on delivery. Check the full total in your bag before
        placing an order.
      </p>
      <h2 id="sizing">Finding your size</h2>
      <p>
        Where measurements are listed, compare them with a similar garment laid
        flat. Select a color first to see its available sizes. Crossed-out sizes
        are sold out.
      </p>
      <h2>Returns & exchanges</h2>
      <p>
        {process.env.FASHILA_RETURNS_POLICY ||
          "Return and exchange terms have not been published. Please confirm eligibility with the boutique before ordering."}
      </p>
      {process.env.FASHILA_SUPPORT_EMAIL && (
        <a
          className="underline"
          href={"mailto:" + process.env.FASHILA_SUPPORT_EMAIL}
        >
          Contact the boutique
        </a>
      )}
      <h2>Order history</h2>
      <p>
        Guest orders are available in the browser used at checkout. Sign in
        before ordering for access across devices.
      </p>
      <Link className="underline" href="/orders">
        View orders →
      </Link>
    </section>
  );
}
