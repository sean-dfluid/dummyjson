'use client';

import styles from "@/app/page.module.css";
import SortSelect from "@/lib/SortSelect/SortSelect";
import CategoryTab from "@/components/CategoryTab";
import ProductContents from "@/components/ProductContents";
import {Category, SORT_OPTIONS_MAP, SortOption} from "@/lib/types";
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
