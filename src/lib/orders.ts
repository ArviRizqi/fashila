import "server-only";
import postgres from "postgres";
import * as local from "./sqlite";
import type { Product } from "@sanity-types";
import { type Order, nextStatus, saleItems } from "./commerce";
const url = process.env.DATABASE_URL;
const globalDB = globalThis as typeof globalThis & { fashilaDB?: postgres.Sql };
const db = url
  ? (globalDB.fashilaDB ??= postgres(url, {
      max: 5,
      idle_timeout: 20,
      connect_timeout: 8,
      prepare: false,
    }))
  : null;
export async function history(owner: string | null): Promise<Order[]> {
  if (!db) return local.history(owner);
  const rows = await db<
    { body: Order }[]
  >`SELECT body FROM fashila_orders ${owner === null ? db`` : db`WHERE owner=${owner}`} ORDER BY created DESC`;
  return rows.map((r) => r.body);
}
async function stockLevels<T extends { _id: string; stock?: number }>(
  products: T[],
): Promise<T[]> {
  if (!db) return local.available(products);
  if (!products.length) return [];
  const rows =
    await db`SELECT item->>'id' AS id, sum((item->>'qty')::int) AS qty FROM fashila_orders CROSS JOIN LATERAL jsonb_array_elements(body->'lines') item WHERE body->>'status'<>'cancelled' AND item->>'id' IN ${db(products.map((p) => p._id))} GROUP BY 1`;
  const sold = new Map(rows.map((r) => [String(r.id), Number(r.qty)]));
  return products.map((p) => ({
    ...p,
    stock: Math.max(0, (p.stock ?? 0) - (sold.get(p._id) ?? 0)),
  }));
}
export async function reserve(order: Order, stocks: Map<string, number>) {
  if (!db) return local.reserve(order, stocks);
  return db.begin(async (tx) => {
    // Lock in a stable order so concurrent carts cannot oversell or deadlock.
    for (const key of [
      "order:" + order.id,
      ...order.lines.map((l) => "stock:" + l.id),
    ].sort())
      await tx`SELECT pg_advisory_xact_lock(hashtextextended(${key},0))`;
    const [prior] =
      await tx`SELECT owner FROM fashila_orders WHERE id=${order.id}`;
    if (prior)
      return prior.owner === order.owner ? null : "Invalid order reference.";
    for (const line of order.lines) {
      const [row] =
        await tx`SELECT coalesce(sum((item->>'qty')::int),0) AS qty FROM fashila_orders CROSS JOIN LATERAL jsonb_array_elements(body->'lines') item WHERE body->>'status'<>'cancelled' AND item->>'id'=${line.id}`;
      if (Number(row.qty) + line.qty > (stocks.get(line.id) ?? 0))
        return (
          line.name +
          " has insufficient stock. Reduce the quantity or remove it."
        );
    }
    await tx`INSERT INTO fashila_orders(id,owner,body,created) VALUES(${order.id},${order.owner},${tx.json(order)},${order.created})`;
    return null;
  });
}
export async function changeStatus(id: string, from: string, to: string) {
  if (!db) return local.changeStatus(id, from, to);
  if (!Object.hasOwn(nextStatus, from) || !nextStatus[from].includes(to))
    throw Error("Invalid transition");
  await db`UPDATE fashila_orders SET body=jsonb_set(body,'{status}',to_jsonb(${to}::text)) WHERE id=${id} AND body->>'status'=${from}`;
}

export async function available<T extends Product>(
  products: T[],
): Promise<T[]> {
  const items = products.flatMap(saleItems);
  let levels: Product[];
  try {
    levels = await stockLevels(items);
  } catch (error) {
    console.error("Stock lookup failed", error);
    levels = [];
  }
  const stock = new Map(levels.map((x) => [x._id, x.stock]));
  return products.map((p) => {
    if (!p.options?.length) return { ...p, stock: stock.get(p._id) };
    const options = p.options.map((v) => ({
      ...v,
      stock: stock.get(p._id + ":" + v._key),
    }));
    return {
      ...p,
      options,
      stock: levels.length
        ? options.reduce((n, v) => n + (v.stock ?? 0), 0)
        : undefined,
    };
  });
}
