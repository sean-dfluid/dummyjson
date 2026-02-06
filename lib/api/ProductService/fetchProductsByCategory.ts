import { ProductsResponse } from '../../types';

interface FetchProductsByCategoryParams {
  slug: string;
  skip: number;
  limit: number;
  sortBy?: "title" | "price";
  order? : "asc" | "desc";
}

export async function fetchProductsByCategory({slug, skip, limit, sortBy, order}:FetchProductsByCategoryParams): Promise<ProductsResponse> {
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
