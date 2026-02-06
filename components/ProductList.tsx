'use client';

import styles from "@/app/page.module.css";
import SortSelect from "@/lib/SortSelect/SortSelect";
import CategoryTab from "@/components/CategoryTab";
import ProductContents from "@/components/ProductContents";
import {Category, SORT_OPTIONS_MAP, SortOption, SORT_OPTIONS, ProductsResponse} from "@/lib/types";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {useInfiniteQuery} from "@tanstack/react-query";
import {fetchProductsByCategory} from "@/lib/api/productService";
import {mapSortOption} from "@/lib/types";

export function useProductsByCategory(slug: string, limit: number, sort: SortOption, initialPage: ProductsResponse) {
  const {sortBy, order} = mapSortOption(sort);

  return useInfiniteQuery({
    queryKey: ["products", slug, limit, sortBy, order],
    enabled: !!slug,
    initialPageParam: 0,
    initialData: initialPage
      ? { pages: [initialPage], pageParams: [0] }
      : undefined,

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
  initialPage: ProductsResponse;
  limit: number;
};

function isSortOption(v: string | null): v is SortOption {
  return v !== null && SORT_OPTIONS.includes(v as SortOption);
}

function useProductBrowse({ initialCategory, initialSort, limit, initialPage }: Args) {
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

  const productsQuery = useProductsByCategory(tab, limit, sort, initialPage);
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
  initialPage: ProductsResponse;
}

export default function ProductList(props: ProductListProps) {
  const {tab, sort, handleTab, handleSort, onProductClick, productsQuery, products} = useProductBrowse(props)

  return (
    <main className={styles.main}>
      {/*Tab*/}
      <CategoryTab
        value={tab}
        onChange={handleTab}
        categories={props.categories}
      />

      {/*Select*/}
      {/*공통컴포넌트로 빼면서 제네릭 타입을 사용했는데, 그래서인지 value와 sortOptions 넘길 때 타입 에러가 떠서 타입 고정을 해줌*/}
      {/*이렇게하지 않고 방법이 있나요...*/}
      <SortSelect <SortOption>
        title="Sorting"
        value={sort}
        onChange={handleSort}
        sortOptions={SORT_OPTIONS_MAP}
      />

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
