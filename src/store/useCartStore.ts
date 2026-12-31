import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@sanity-types";

export interface CartItem extends Product {
  selection?: Pick<Product, "name"> & { color?: string; size?: string };
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  favorites: Product[];
  toggle: (p: Product) => void;
  addToCart: (product: Product, selection?: CartItem["selection"]) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],
      toggle: (p) =>
        set((s) => ({
          favorites: s.favorites.some((x) => x._id === p._id)
            ? s.favorites.filter((x) => x._id !== p._id)
            : [...s.favorites, p],
        })),
      addToCart: (product, selection) => {
        const { cart } = get();
        const existingItem = cart.find((item) => item._id === product._id);
        if ((existingItem?.quantity ?? 0) >= (product.stock ?? 0)) return;
        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item._id === product._id
                ? { ...product, selection, quantity: item.quantity + 1 }
                : item,
            ),
          });
        } else {
          set({ cart: [...cart, { ...product, selection, quantity: 1 }] });
        }
      },
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter((item) => item._id !== productId) });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set({
          cart: get().cart.map((item) =>
            item._id === productId
              ? { ...item, quantity: Math.min(quantity, item.stock ?? 0) }
              : item,
          ),
        });
      },
      clearCart: () => set({ cart: [] }),
      getTotalPrice: () => {
        return get().cart.reduce((total, item) => {
          const price = item.discount
            ? (item.price || 0) - item.discount
            : item.price || 0;
          return total + price * item.quantity;
        }, 0);
      },
      getTotalItems: () => {
        return get().cart.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: "fashila-cart",
    },
  ),
);
