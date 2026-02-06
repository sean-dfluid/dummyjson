import {fetchProductsByCategory} from "@/lib/api/ProductService/fetchProductsByCategory";
import {useInfiniteQuery} from "@tanstack/react-query";
import {SortOption} from "@/lib/types";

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