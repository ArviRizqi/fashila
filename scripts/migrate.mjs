import env from "@next/env";
import postgres from "postgres";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
env.loadEnvConfig(process.cwd(), true);
if (!process.env.DATABASE_URL) throw Error("DATABASE_URL required");
const db = postgres(process.env.DATABASE_URL, { max: 1 });
try {
  await db.begin(async (sql) => {
    await sql`CREATE TABLE IF NOT EXISTS fashila_orders(id text PRIMARY KEY, owner text NOT NULL, body jsonb NOT NULL, created timestamptz NOT NULL)`;
    await sql`CREATE INDEX IF NOT EXISTS fashila_owner ON fashila_orders(owner,created DESC)`;
    if (!fs.existsSync(".data/orders.sqlite")) return;
    const old = new DatabaseSync(".data/orders.sqlite", { readOnly: true });
    try {
      const rows = old.prepare("SELECT id,owner,body FROM orders").all();
      for (const row of rows) {
        const order = JSON.parse(row.body);
        if (order.id !== row.id || order.owner !== row.owner)
          throw Error("Invalid SQLite order");
        await sql`INSERT INTO fashila_orders VALUES (${row.id},${row.owner},${sql.json(order)},${order.created}) ON CONFLICT(id) DO NOTHING`;
        const [saved] =
          await sql`SELECT owner,body FROM fashila_orders WHERE id=${row.id}`;
        if (saved.owner !== row.owner || saved.body.created !== order.created)
          throw Error("Order ID collision");
      }
      console.log("SQLite rows checked:", rows.length);
    } finally {
      old.close();
    }
  });
  console.log("PostgreSQL schema ready");
} finally {
  await db.end();
}
