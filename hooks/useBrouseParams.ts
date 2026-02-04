'use client';

import {usePathname, useRouter, useSearchParams} from "next/navigation";
import {SORT_OPTIONS, SortOption} from "@/lib/types";

//
function isSortOption(v: string | null): v is SortOption {
  return v !== null && SORT_OPTIONS.includes(v as SortOption);
}
export function useBrowseParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams()

  const categoryFromUrl = searchParams.get("category") ?? "";
  const raw = searchParams.get("sort");
  const sortFromUrl: SortOption = isSortOption(raw) ? raw : "price_desc";

  const setParam = (key:string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`);
  }

  const handleTab = (selected: string) => {
    setParam("category", selected);
  }

  const handleSort = (selected: string) => {
    setParam("sort", selected);
  }

  return {categoryFromUrl, sortFromUrl, handleTab, handleSort}
}