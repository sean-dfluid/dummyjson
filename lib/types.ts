export interface Category  {
  slug: string;
  name: string;
  url: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  discountPercentage: number;
  thumbnail: string;
  price: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export type SortOption = "price_desc" | "price_asc" | "title_asc" | "title_desc";

export const SORT_OPTIONS: SortOption[] = ["title_asc", "title_desc", "price_asc", "price_desc"];

export const sortOptionLabel: Record<SortOption, string> = {
  'price_desc': '가격 높은 순',
  'price_asc': '가격 낮은 순',
  'title_asc': 'A-Z',
  'title_desc': 'Z-A'
}

export const SORT_OPTIONS_MAP = SORT_OPTIONS.map((v) => ({
  value: v,
  label: sortOptionLabel[v]
}))