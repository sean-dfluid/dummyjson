import ProductList from "@/components/ProductList";
import {fetchCategories} from "@/lib/api/ProductService/fetchCategories";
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

  return (
    <ProductList
      categories={categories}
      initialCategory={initialCategory}
      initialSort={initialSort}
      limit={10}
    />
  )
}