import type { PagebleResponse } from "@/shared/model";

export interface Product {
  id: number;
  category_id: number;
  category_name: string;
  name: string;
  sku: string;
  price: number;
  created_at: string;
  stock: number;
}

export interface ProductPayload {
  category_id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
}

export type ProductListResponse = PagebleResponse<Product> & {
  category_id?: string;
}


