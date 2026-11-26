import { z } from 'zod';

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected date in YYYY-MM-DD format');

export const createProductDtoSchema = z.object({
  category_id: z.number().int().positive(),
  name: z.string().trim().min(2).max(160),
  sku: z.string().trim().min(2).max(64),
  price: z.number().nonnegative(),
  created_at: dateSchema.optional(),
  stock: z.number().int().nonnegative().default(0),
});

export const updateProductDtoSchema = createProductDtoSchema.partial()
  .refine((data) => Object.keys(data).length > 0, 'At least one field is required');

export const productIdParamsSchema = z.object({
  id: z.string(),
});

export const productListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
  category_id: z.coerce.number().int().positive().optional(),
});

export const productResponseDtoSchema = z.object({
  id: z.number().int(),
  category_id: z.number().int(),
  category_name: z.string(),
  name: z.string(),
  sku: z.string(),
  price: z.number(),
  created_at: z.string(),
  stock: z.number().int(),
});

export type CreateProductDto = z.infer<typeof createProductDtoSchema>;
export type UpdateProductDto = z.infer<typeof updateProductDtoSchema>;
export type ProductResponseDto = z.infer<typeof productResponseDtoSchema>;
export type ProductListQueryDto = z.infer<typeof productListQuerySchema>;
