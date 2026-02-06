import {Product} from "@/lib/types";

export async function fetchProductById(productId: string): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${encodeURIComponent(productId)}`)

  if(!res.ok) throw new Error("product 불러오기 실패")
  return res.json()
}