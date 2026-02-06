'use client';

import styles from "@/app/page.module.css";
import SortSelect from "@/components/SortSelect";
import CategoryTab from "@/components/CategoryTab";
import ProductContents from "@/components/ProductContents";
import {Category, SortOption} from "@/lib/types";
import {useProductBrowse} from "@/hooks/useProductBrowse";

interface HomeClientProps {
  categories: Category[];
  initialCategory: string;
  initialSort: SortOption;
  limit: number;
}

export default function HomeClient(props: HomeClientProps) {
  const {tab, sort, handleTab, handleSort, onProductClick, productsQuery, products} = useProductBrowse(props)

  return (
    <main className={styles.main}>
      {/*Tab*/}
      <CategoryTab value={tab} onChange={handleTab} categories={props.categories}/>

      {/*Select*/}
      <SortSelect value={sort} onChange={handleSort}/>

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
