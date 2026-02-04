"use client";

import { useEffect, useState } from "react";
import type { Category } from "@/lib/types";

// 카테고리
export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((c: Category[]) => setCategories(c));
  }, []);

  return categories;
}
