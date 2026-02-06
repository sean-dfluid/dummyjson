import {create} from 'zustand';
import {Product} from "@/lib/types";

type CartItem = {
  id: number;
  title: string;
  price: number;
  qty: number;
}

type CartState = {
  cartItems: CartItem[];

  addItem: (product: Product, quantity: number) => void;
}

export const useCartStore = create<CartState>((set) => ({
  cartItems: [],
  addItem: (p, qty = 1) =>
    set((state) => {
      const found = state.cartItems.find((i) => i.id === p.id);
      if (found) {
        return {
          cartItems: state.cartItems.map((i) =>
            i.id === p.id ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return {
        cartItems: [...state.cartItems, { id: p.id, title: p.title, price: p.price, qty }],
      };
    }),
}))
