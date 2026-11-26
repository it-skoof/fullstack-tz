export interface StockCategory {
    "category_id": number,
    "category_name": string,
    "stock": number,
    "products": number
};


export interface Category {
  id: number;
  name: string;
  description: string | null;
  discount: number;
  created_at: string;
  sort_order: number;
}
