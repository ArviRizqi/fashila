import type { Product } from "../../sanity.types";
export const cents = (p: Pick<Product, "price" | "discount">) =>
  Math.round(((p.price ?? 0) - (p.discount ?? 0)) * 100);
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n / 100,
  );
export const shipping = (subtotal: number) => (subtotal >= 20000 ? 0 : 500);
export type Line = { id: string; name: string; qty: number; unit: number };
export type Order = {
  id: string;
  owner: string;
  created: string;
  status: string;
  lines: Line[];
  total: number;
  address: string;
  phone: string;
  recipient: string;
  method: string;
};
export const nextStatus: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};
