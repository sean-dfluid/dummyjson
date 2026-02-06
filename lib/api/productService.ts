import {Category, Product, ProductsResponse} from "@/lib/types";

// 카테고리 불러오기
export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch("https://dummyjson.com/products/categories")

  if(!res.ok) throw new Error("category 불러오기 실패")
  return res.json()
}

// id별 product 상세 불러오기
export async function fetchProductById(productId: string): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${encodeURIComponent(productId)}`)

  if(!res.ok) throw new Error("product 불러오기 실패")
  return res.json()
}

interface FetchProductsByCategoryParams {
  slug: string;
  skip: number;
  limit: number;
  sortBy?: "title" | "price";
  order? : "asc" | "desc";
}

// 카테고리별 product 리스트 불러오기
export async function fetchProductsByCategory({slug, skip, limit, sortBy, order}:FetchProductsByCategoryParams): Promise<ProductsResponse> {
  // 아래 fetch 함수 외 정렬 옵션은 어디서 해줘야하는지 ...
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  // 정렬 선택 시 params에 더해주기
  if(sortBy) params.set('sortBy', sortBy);
  if(order) params.set('order', order);

  const res = await fetch(
    // 상품 {limit}개씩 가져오기, {skip}개씩 더보기
    `https://dummyjson.com/products/category/${encodeURIComponent(slug)}?${params.toString()}`,
  );

  if (!res.ok) throw new Error("product 불러오기 실패");
  return res.json();
}
