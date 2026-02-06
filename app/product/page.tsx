import ProductList from "@/components/ProductList";
import {mapSortOption} from "@/lib/types";
import {fetchCategories, fetchProductsByCategory} from "@/lib/api/productService";
import {SORT_OPTIONS, SortOption} from "@/lib/types";

type PageProps = {
  searchParams: { category?: string; sort?: string };
};

export default async function ProductPage({ searchParams }: PageProps) {
  const categories = await fetchCategories();

  const defaultCategory = categories[0]?.slug ?? ""

  const initialCategory =
    searchParams.category && categories.some((c) => c.slug === searchParams.category)
      ? searchParams.category
      : defaultCategory;

  const initialSort: SortOption =
    searchParams.sort && SORT_OPTIONS.includes(searchParams.sort as SortOption)
      ? (searchParams.sort as SortOption)
      : "price_desc";

  const {sortBy, order} = mapSortOption(initialSort);

  const firstPage = await fetchProductsByCategory({
    slug: categories[0].slug,
    limit: 10,
    skip: 0,
    sortBy: sortBy,
    order:order
  })

  return (
    <ProductList
      categories={categories}
      initialCategory={initialCategory}
      initialSort={initialSort}
      limit={10}
      initialPage={firstPage}
    />
  )
}