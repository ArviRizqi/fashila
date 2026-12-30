import "server-only";
import { mkdirSync } from "node:fs";
import { type Order, nextStatus } from "./commerce";
import type { DatabaseSync } from "node:sqlite";
let connection: DatabaseSync | undefined;
function db() {
  if (connection) return connection;
  mkdirSync(".data", { recursive: true });
  const sqlite = process.getBuiltinModule("node:sqlite")!;
  const conn = new sqlite.DatabaseSync(".data/orders.sqlite");
  conn.exec(
    "PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY, owner TEXT NOT NULL, body TEXT NOT NULL); CREATE INDEX IF NOT EXISTS customer ON orders(owner)",
  );
  connection = conn;
  return conn;
}
export function history(owner: string | null) {
  const rows =
    owner === null
      ? db().prepare("SELECT body FROM orders ORDER BY rowid DESC").all()
      : db()
          .prepare("SELECT body FROM orders WHERE owner=? ORDER BY rowid DESC")
          .all(owner);
  return rows.map((r) => JSON.parse(String(r.body)) as Order);
}
export function reserve(order: Order, stocks: Map<string, number>) {
  const conn = db();
  conn.exec("BEGIN IMMEDIATE");
  try {
    const row = conn
      .prepare("SELECT owner FROM orders WHERE id=?")
      .get(order.id);
    if (row)
      return row.owner === order.owner ? null : "Invalid order reference.";
    for (const item of order.lines) {
      const sold = conn
        .prepare(
          `SELECT COALESCE(sum(json_extract(j.value,'$.qty')),0) AS qty FROM orders, json_each(body,'$.lines') j WHERE json_extract(body,'$.status')!='cancelled' AND json_extract(j.value,'$.id')=?`,
        )
        .get(item.id);
      if (Number(sold?.qty) + item.qty > (stocks.get(item.id) ?? 0))
        return (
          item.name +
          " has insufficient stock. Reduce the quantity or remove it."
        );
    }
    conn
      .prepare("INSERT INTO orders VALUES(?,?,?)")
      .run(order.id, order.owner, JSON.stringify(order));
    conn.exec("COMMIT");
    return null;
  } finally {
    if (conn.isTransaction) conn.exec("ROLLBACK");
  }
}
export function changeStatus(id: string, from: string, to: string) {
  if (!Object.hasOwn(nextStatus, from) || !nextStatus[from].includes(to))
    throw Error("Invalid transition");
  db()
    .prepare(
      "UPDATE orders SET body=json_set(body,'$.status',?) WHERE id=? AND json_extract(body,'$.status')=?",
    )
    .run(to, id, from);
}
export function available<T extends { _id: string; stock?: number }>(
  products: T[],
): T[] {
  const rows = db()
    .prepare(
      `SELECT json_extract(j.value,'$.id') AS id,sum(json_extract(j.value,'$.qty')) AS qty FROM orders, json_each(body,'$.lines') j WHERE json_extract(body,'$.status')!='cancelled' GROUP BY 1`,
    )
    .all();
  const sold = new Map(rows.map((r) => [String(r.id), Number(r.qty)]));
  return products.map((p) => ({
    ...p,
    stock: Math.max(0, (p.stock ?? 0) - (sold.get(p._id) ?? 0)),
  }));
}
