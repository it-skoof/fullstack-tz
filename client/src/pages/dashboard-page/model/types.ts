import type { StockCategory } from "@/entities/category/model"
import type { Product } from "@/entities/product"

export interface DashboardStats {
  summary: {
    "total_products": number,
    "total_categories": number,
    "total_stock": number,
    "inventory_value": number,
    "low_stock_count": number
  },
  "stock_by_category": StockCategory[],
  "recent_products": Product[]
}