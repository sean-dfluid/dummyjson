'use client'

import {useMutation} from "@tanstack/react-query";
import {useCartStore} from "@/stores/cart.store";
import {Product} from "@/lib/types";

type AddToCartVars = { product: Product; qty?: number };

export function useAddToCartMutation() {
  const addItem = useCartStore((s) => s.addItem)

  return useMutation({
    mutationKey: ['cart', 'add'],
    mutationFn: async ({ product, qty = 1 }: AddToCartVars) => {
      return { product, qty };
    },
    onSuccess: ({
      product, qty
    }) => {
      addItem(product, qty)
    }
  })
}