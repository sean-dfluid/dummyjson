"use client";

import { useEffect } from "react";
import type { Category } from "@/lib/types";

// 초기 category URL set
export function useEnsureCategoryParam(
  categoryFromUrl: string,
  categories: Category[],
  setCategory: (slug: string) => void
) {
  useEffect(() => {
    if (!categoryFromUrl && categories.length > 0) {
      setCategory(categories[0].slug);
    }
  }, [categoryFromUrl, categories, setCategory]);
}
