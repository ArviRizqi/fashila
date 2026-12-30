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
    id === "./commerce" ? commerce : local(id),
  );
  return api;
}
const commerce = load("commerce");
const { reserve, history, available, changeStatus } = load("orders");
process.chdir(tmp);
assert.equal(commerce.cents({ price: 150, discount: 10 }), 14000);
assert.equal(commerce.shipping(19999), 500);
assert.equal(commerce.shipping(20000), 0);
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
