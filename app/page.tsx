'use client'

import styles from "./page.module.css";
import {useProductsByCategory} from "@/hooks/useProductsByCategory";
import {useRouter} from "next/navigation"
import SortSelect from "@/components/SortSelect";
import CategoryTab from "@/components/CategoryTab";
import ProductContents from "@/components/ProductContents";
import {useBrowseParams} from "@/hooks/useBrouseParams";
import {useCategories} from "@/hooks/useCategories";
import {useEnsureCategoryParam} from "@/hooks/useEnsureCategoryParam";

export default function Home() {
  const router = useRouter();
  const {categoryFromUrl, sortFromUrl, handleSort, handleTab} = useBrowseParams();
  const categories = useCategories();

  useEnsureCategoryParam(categoryFromUrl, categories, handleTab);

  const tab = categoryFromUrl || categories[0]?.slug || "";
  const productsQuery = useProductsByCategory(tab, 10, sortFromUrl)
  const products = productsQuery.data?.pages.flatMap((page) => page.products) ?? [];

  return (
    <main className={styles.main}>
      {/*Tab*/}
      <CategoryTab value={tab} onChange={handleTab} categories={categories}/>

      {/*Select*/}
      <SortSelect value={sortFromUrl} onChange={handleSort} />

      {/*Contents*/}
      <ProductContents
        products={products}
        isLoading={productsQuery.isLoading}
        hasNextPage={productsQuery.hasNextPage}
        onFetchNextPage={productsQuery.fetchNextPage}
        onProductClick={(id) => router.push(`/product/${id.toString()}`)}
      />
    </main>
  );
}
