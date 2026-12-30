import { auth } from "@clerk/nextjs/server";
import { cookies } from "next/headers";
import { history } from "@/lib/orders";
import { money, nextStatus } from "@/lib/commerce";
import { updateOrder } from "@/actions/orders";
import Link from "next/link";
export default async function Orders() {
  const { userId } = await auth();
  const guest = (await cookies()).get("fashila-guest")?.value;
  const admin = !!userId && userId === process.env.FASHILA_ADMIN_ID;
  const orders = admin
    ? await history(null)
    : [
        ...(userId ? await history(userId) : []),
        ...(guest ? await history("guest:" + guest) : []),
      ];
  return (
    <section className="max-w-3xl mx-auto p-6 space-y-5">
      <h1 className="font-bold text-3xl">
        {admin ? "Manage orders" : "Your orders"}
      </h1>
      {!orders.length && (
        <Link href="/shop">No orders yet. Browse products →</Link>
      )}
      {orders.map((o) => (
        <article
          key={o.id}
          className="rounded-xl border p-5 space-y-3 break-words"
        >
          <div className="flex justify-between">
            <strong>
              #{o.id.slice(0, 8)} · {o.created.slice(0, 10)}
            </strong>
            <span className="capitalize text-dark-green">{o.status}</span>
          </div>
          {o.lines.map((l) => (
            <p key={l.id}>
              {l.qty} × {l.name} · {money(l.qty * l.unit)}
            </p>
          ))}
          <p className="font-semibold">
            {money(o.total)} including shipping · {o.method}
          </p>
          <p>
            {o.recipient} · {o.phone}
            <br />
            {o.address}
          </p>
          {admin && (
            <form action={updateOrder}>
              <input type="hidden" name="id" value={o.id} />
              <input type="hidden" name="from" value={o.status} />
              {nextStatus[o.status].map((s) => (
                <button
                  className="border p-2 rounded mr-2"
                  key={s}
                  name="to"
                  value={s}
                >
                  Mark {s}
                </button>
              ))}
            </form>
          )}
        </article>
      ))}
    </section>
  );
}
