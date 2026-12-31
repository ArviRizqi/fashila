import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import ts from "typescript";
import { createRequire } from "node:module";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "fashila-"));
const local = createRequire(import.meta.url);
function load(name) {
  const source = fs.readFileSync(
    path.resolve(import.meta.dirname, "../src/lib/" + name + ".ts"),
    "utf8",
  );
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const api = {};
  new Function("exports", "require", outputText)(api, (id) =>
    id === "./commerce"
      ? commerce
      : id === "./sqlite"
        ? load("sqlite")
        : local(id),
  );
  return api;
}
const commerce = load("commerce");
if (process.argv.includes("--pg")) {
  await testPostgres();
}

const { reserve, history, available, changeStatus } = load("sqlite");
process.chdir(tmp);
assert.equal(commerce.cents({ price: 150, discount: 10 }), 14000);
assert.equal(commerce.shipping(19999), 500);
assert.equal(commerce.shipping(20000), 0);
const shirt = {
  _id: "top",
  name: "Top",
  stock: 20,
  options: [
    { _key: "s", color: "Red", size: "S", stock: 1 },
    { _key: "m", color: "Red", size: "M", stock: 2 },
  ],
};
const units = commerce.saleItems(shirt);
assert.deepEqual(
  units.map((x) => x._id),
  ["top:s", "top:m"],
);
assert.equal(units[0].name, "Top · Red / S");
assert.equal(commerce.saleItems({ _id: "legacy" })[0]._id, "legacy");
const limits = new Map(units.map((x) => [x._id, x.stock]));
const variantOrder = {
  id: "choice",
  owner: "variant",
  status: "pending",
  lines: [{ id: "top:s", qty: 1, name: "S" }],
};
assert.equal(reserve(variantOrder, limits), null);
assert.deepEqual(
  available(units).map((x) => x.stock),
  [0, 2],
);
changeStatus("choice", "pending", "cancelled");
assert.deepEqual(
  available(units).map((x) => x.stock),
  [1, 2],
);
const stock = new Map([["shirt", 2]]);
const order = {
  id: "one",
  owner: "a",
  status: "pending",
  lines: [{ id: "shirt", qty: 2, name: "Shirt" }],
};
assert.equal(reserve(order, stock), null);
assert.equal(reserve(order, stock), null);
assert.equal(history("a").length, 1);
assert.equal(history("b").length, 0);
assert.match(reserve({ ...order, id: "two" }, stock), /insufficient/);
assert.equal(available([{ _id: "shirt", stock: 2 }])[0].stock, 0);
assert.throws(() => changeStatus("one", "pending", "delivered"));
changeStatus("one", "pending", "cancelled");
assert.equal(available([{ _id: "shirt", stock: 2 }])[0].stock, 2);
assert.equal(reserve({ ...order, id: "two" }, stock), null);
console.log(
  "Passed: pricing, shipping, duplicate submissions, isolation, stock and cancellation",
);

async function testPostgres() {
  const { default: env } = await import("@next/env");
  env.loadEnvConfig(process.cwd(), true);
  if (!process.env.DATABASE_URL) throw Error("Missing DATABASE_URL");
  const { default: postgres } = await import("postgres");
  const schema = "test_" + crypto.randomUUID().replaceAll("-", "");
  const sql = postgres(process.env.DATABASE_URL, {
    connection: { search_path: schema },
  });
  globalThis.fashilaDB = sql;
  try {
    await sql`CREATE SCHEMA ${sql(schema)}`;
    await sql`CREATE TABLE fashila_orders (LIKE public.fashila_orders INCLUDING ALL)`;
    const store = load("orders");
    const order = {
      id: "one",
      owner: "a",
      created: new Date().toISOString(),
      status: "pending",
      lines: [{ id: "a", qty: 2, name: "coat" }],
    };
    const stocks = new Map([["a", 2]]);
    const results = await Promise.all(
      ["one", "two"].map((id) => store.reserve({ ...order, id }, stocks)),
    );
    assert.equal(results.filter((r) => r === null).length, 1);
    assert.equal((await store.history("b")).length, 0);
    const [saved] = await store.history("a");
    assert.equal(await store.reserve(saved, stocks), null);
    assert.equal((await store.history(null)).length, 1);
    assert.equal((await store.available([{ _id: "a", stock: 2 }]))[0].stock, 0);
    await assert.rejects(store.changeStatus(saved.id, "pending", "delivered"));
    await store.changeStatus(saved.id, "pending", "cancelled");
    assert.equal((await store.available([{ _id: "a", stock: 2 }]))[0].stock, 2);
    console.log(
      "PostgreSQL passed: concurrent checkout, isolation, idempotence and stock",
    );
  } finally {
    try {
      await sql`DROP SCHEMA IF EXISTS ${sql(schema)} CASCADE`;
    } finally {
      await sql.end();
    }
  }
}
