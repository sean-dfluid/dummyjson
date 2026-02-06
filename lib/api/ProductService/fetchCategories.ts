import {Category} from "@/lib/types";

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch("https://dummyjson.com/products/categories")

  if(!res.ok) throw new Error("category 불러오기 실패")
  return res.json()
}