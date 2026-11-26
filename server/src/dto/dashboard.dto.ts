import { z } from 'zod';

export const dashboardResponseDtoSchema = z.object({
  summary: z.object({
    total_products: z.number().int(),
    total_categories: z.number().int(),
    total_stock: z.number().int(),
    inventory_value: z.number(),
    low_stock_count: z.number().int(),
  }),

  stock_by_category: z.array(
    z.object({
      category_id: z.number().int(),
      category_name: z.string(),
      stock: z.number().int(),
      products: z.number().int(),
    }),
  ),

  recent_products: z.array(
    z.object({
      id: z.number().int(),
      name: z.string(),
      sku: z.string(),
      category_name: z.string(),
      price: z.number(),
      stock: z.number().int(),
      created_at: z.string(),
    }),
  ),
});

export type DashboardResponseDto = z.infer<
  typeof dashboardResponseDtoSchema
>;