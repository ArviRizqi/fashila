"use server";
import { auth } from "@clerk/nextjs/server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { client } from "@/sanity/lib/client";
import { reserve, changeStatus } from "@/lib/orders";
import { saleItems, cents, shipping, type Line } from "@/lib/commerce";
import type { Product } from "@sanity-types";
export async function placeOrder(
  id: string,
  items: Pick<Line, "id" | "qty" | "unit">[],
  data: FormData,
) {
  const { userId } = await auth();
  const jar = await cookies();
  const guest = jar.get("fashila-guest")?.value || crypto.randomUUID();
  if (!userId)
    jar.set("fashila-guest", guest, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 31536000,
    });
  const owner = userId ?? "guest:" + guest;
  const field = (key: string) => String(data.get(key) ?? "").trim();
  const recipient = field("recipient"),
    phone = field("phone"),
    address = field("address");
  if (
    recipient.length < 2 ||
    recipient.length > 100 ||
    address.length < 10 ||
    address.length > 500 ||
    !/^\+?[0-9 -]{8,22}$/.test(phone) ||
    phone.replace(/\D/g, "").length < 8
  )
    return "Check your name, phone and full delivery address.";
  if (
    typeof id !== "string" ||
    !/^[a-f0-9-]{36}$/.test(id) ||
    !Array.isArray(items) ||
    !items.length ||
    items.length > 100 ||
    items.some(
      (i) =>
        typeof i?.id !== "string" || !Number.isSafeInteger(i.qty) || i.qty < 1,
    ) ||
    new Set(items.map((i) => i.id)).size !== items.length
  )
    return "Invalid cart.";
  const products = await client
    .withConfig({ useCdn: false })
    .fetch<
      Product[]
    >('*[_type=="product" && _id in $ids]{_id,name,price,discount,stock,options}', { ids: items.map((i) => i.id.split(":")[0]) }, { cache: "no-store" });
  const inventory = products.flatMap(saleItems);
  const lines: Line[] = [];
  for (const i of items) {
    const p = inventory.find((p) => p._id === i.id);
    if (
      !p ||
      !p.name ||
      !Number.isSafeInteger(p.stock) ||
      i.qty > (p.stock ?? 0) ||
      cents(p) <= 0 ||
      cents(p) !== i.unit
    )
      return "Price or stock changed. Remove the affected item and add it again from Shop.";
    lines.push({ id: i.id, name: p.name, qty: i.qty, unit: cents(p) });
  }
  const subtotal = lines.reduce((s, l) => s + l.unit * l.qty, 0);
  if (!Number.isSafeInteger(subtotal + shipping(subtotal)))
    return "Invalid total.";
  const error = await reserve(
    {
      id,
      owner,
      recipient,
      address,
      phone,
      lines,
      total: subtotal + shipping(subtotal),
      status: "pending",
      created: new Date().toISOString(),
      method: "Cash on delivery",
    },
    new Map(inventory.map((p) => [p._id, p.stock ?? 0])),
  );
  revalidatePath("/orders");
  return error;
}
export async function updateOrder(data: FormData) {
  const { userId } = await auth();
  if (!userId || userId !== process.env.FASHILA_ADMIN_ID)
    throw Error("Unauthorized");
  await changeStatus(
    String(data.get("id")),
    String(data.get("from")),
    String(data.get("to")),
  );
  revalidatePath("/orders");
}
