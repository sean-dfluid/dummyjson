'use client';

import styles from "@/app/page.module.css";
import SortSelect from "@/lib/SortSelect/SortSelect";
import CategoryTab from "@/components/CategoryTab";
import ProductContents from "@/components/ProductContents";
import {Category, SORT_OPTIONS_MAP, SortOption, SORT_OPTIONS} from "@/lib/types";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {useInfiniteQuery} from "@tanstack/react-query";
import {fetchProductsByCategory} from "@/lib/api/ProductService/fetchProductsByCategory";

function mapSortOption(option: SortOption) {
  switch (option) {
    case "price_desc":
      return { sortBy: "price" as const, order: "desc" as const };
    case "price_asc":
      return { sortBy: "price" as const, order: "asc" as const };
    case "title_asc":
      return { sortBy: "title" as const, order: "asc" as const };
    case "title_desc":
      return { sortBy: "title" as const, order: "desc" as const };
  }
}

export function useProductsByCategory(slug: string, limit: number, sort: SortOption) {
  const {sortBy, order} = mapSortOption(sort);

  return useInfiniteQuery({
    queryKey: ["products", slug, limit, sortBy, order],
    enabled: !!slug,
    initialPageParam: 0,

    queryFn: ({pageParam}) =>
      fetchProductsByCategory({
        slug, limit, skip: pageParam as number, sortBy, order,
      }),

    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit; // skip값 계산
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  })
}

type Args = {
  categories: Category[];
  initialCategory: string;
  initialSort: SortOption;
  limit: number;
};

function isSortOption(v: string | null): v is SortOption {
  return v !== null && SORT_OPTIONS.includes(v as SortOption);
}

function useProductBrowse({ initialCategory, initialSort, limit }: Args) {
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

interface ProductListProps {
  categories: Category[];
  initialCategory: string;
  initialSort: SortOption;
  limit: number;
}

export default function ProductList(props: ProductListProps) {
  const {tab, sort, handleTab, handleSort, onProductClick, productsQuery, products} = useProductBrowse(props)

  return (
    <main className={styles.main}>
      {/*Tab*/}
      <CategoryTab value={tab} onChange={handleTab} categories={props.categories}/>

      {/*Select*/}
      <SortSelect title="Sorting" value={sort} onChange={handleSort} sortOptions={SORT_OPTIONS_MAP}/>

      {/*Contents*/}
      <ProductContents
        products={products}
        isLoading={productsQuery.isLoading}
        hasNextPage={productsQuery.hasNextPage}
        onFetchNextPage={productsQuery.fetchNextPage}
        onProductClick={onProductClick}
      />
    </main>
  );
}
