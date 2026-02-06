"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Category, SortOption } from "@/lib/types";
import { SORT_OPTIONS } from "@/lib/types";
import { useProductsByCategory } from "@/hooks/useProductsByCategory";

type Args = {
  categories: Category[];
  initialCategory: string;
  initialSort: SortOption;
  limit: number;
};

function isSortOption(v: string | null): v is SortOption {
  return v !== null && SORT_OPTIONS.includes(v as SortOption);
}

export function useProductBrowse({ initialCategory, initialSort, limit }: Args) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categoryFromUrl = searchParams.get("category");
  const rawSort = searchParams.get("sort");

  // 카테고리/정렬 초기값 OR URL에서 불러오기
  const tab = categoryFromUrl ?? initialCategory;
  const sort: SortOption = isSortOption(rawSort) ? rawSort : initialSort;

  const updateUrl = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`);
  };

  const handleTab = (selected: string) => updateUrl("category", selected);
  const handleSort = (selected: SortOption) => updateUrl("sort", selected);

  const onProductClick = (id: number) => router.push(`/product/${id}`);

  const productsQuery = useProductsByCategory(tab, limit, sort);
  const products = useMemo(
    () => productsQuery.data?.pages.flatMap((p) => p.products) ?? [],
    [productsQuery.data]
  );

  return { tab, sort, productsQuery, products, handleTab, handleSort, onProductClick };
}
