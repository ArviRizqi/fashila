import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { randomBytes } from "node:crypto";
import path from "node:path";
import postgres from "postgres";
import env from "@next/env";
env.loadEnvConfig(process.cwd(), true);
const root = path.resolve(".data"),
  dir = path.join(root, "pg-fashila");
const port = 55439;
function run(tool, ...args) {
  const binary = path.join(
    process.env.PG_BIN ||
      (process.platform === "win32"
        ? "C:/Program Files/PostgreSQL/18/bin"
        : ""),
    tool,
  );
  execFileSync(binary, args, { windowsHide: true, stdio: "inherit" });
}
function ctl(...args) {
  run("pg_ctl", "-D", dir, ...args);
}
if (process.argv[2] === "stop") {
  ctl("stop", "-m", "fast");
  process.exit();
}
if (
  process.env.DATABASE_URL &&
  !process.env.DATABASE_URL.includes("@127.0.0.1:" + port + "/fashila")
)
  throw Error("Existing DATABASE_URL: use db:migrate instead.");
fs.mkdirSync(root, { recursive: true });
const secret = path.join(root, "pg-owner");
if (!fs.existsSync(path.join(dir, "PG_VERSION"))) {
  if (!fs.existsSync(secret))
    fs.writeFileSync(secret, randomBytes(32).toString("hex"), {
      mode: 0o600,
      flag: "wx",
    });
  run(
    "initdb",
    "-D",
    dir,
    "-U",
    "local_owner",
    "--auth=scram-sha-256",
    "--encoding=UTF8",
    "--locale=C",
    "--pwfile=" + secret,
  );
}
if (!fs.existsSync(path.join(dir, "postmaster.pid")))
  ctl(
    "-l",
    path.join(root, "pg.log"),
    "-o",
    "-h 127.0.0.1 -p " + port,
    "-w",
    "start",
  );
if (!process.env.DATABASE_URL) {
  const sql = postgres({
    host: "127.0.0.1",
    port,
    username: "local_owner",
    database: "postgres",
    password: fs.readFileSync(secret, "utf8"),
    max: 1,
  });
  try {
    const password = randomBytes(32).toString("hex");
    if (!(await sql`select 1 from pg_roles where rolname='boutique'`).length)
      await sql.unsafe(
        "CREATE ROLE boutique LOGIN PASSWORD '" + password + "'",
      );
    else
      throw Error("Role already exists. Restore .env.local before continuing.");
    if (!(await sql`select 1 from pg_database where datname='fashila'`).length)
      await sql`CREATE DATABASE fashila OWNER boutique`;
    fs.appendFileSync(
      ".env.local",
      "\nDATABASE_URL=postgresql://boutique:" +
        password +
        "@127.0.0.1:" +
        port +
        "/fashila\n",
      { mode: 0o600 },
    );
  } finally {
    await sql.end();
  }
}
console.log("PostgreSQL ready on localhost:" + port);
