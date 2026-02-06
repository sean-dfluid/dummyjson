'use client';

import styles from "@/app/page.module.css";
import {Product} from "@/lib/types";
import {useRouter} from "next/navigation";

interface ProductContentsProps {
  products: Product[];
  isLoading: boolean;
  hasNextPage?: boolean;
  onFetchNextPage: () => void;
  onProductClick: (id: number) => void;
}

const ProductContents = ({
  products,
  isLoading,
  hasNextPage,
  onFetchNextPage,
  onProductClick,
  }: ProductContentsProps) => {
  const router = useRouter();
  
  return (
    <>
      {/*Contents 뿌리기*/}
      {isLoading && <p>Loading...</p>}
      {!isLoading && (
        <ul className={styles.list}>
          {products.map((product) => (
            <li key={product.id} onClick={() => onProductClick(product.id)}>
              <div>
                <div>상품명: {product.title}</div>
                <div>가격: {product.price}</div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/*더보기 버튼*/}
      {hasNextPage &&
      <button onClick={() => onFetchNextPage()}>더보기</button>}
    </>
  )
}

export default ProductContents;