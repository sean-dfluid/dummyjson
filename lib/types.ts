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
