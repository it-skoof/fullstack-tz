import { z } from 'zod';

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected date in YYYY-MM-DD format');

export const createCategoryDtoSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(500).nullable().optional(),
  discount: z.number().min(0).max(100).default(0),
  created_at: dateSchema.optional(),
  sort_order: z.number().int().default(0),
});

export const updateCategoryDtoSchema = createCategoryDtoSchema.partial()
  .refine((data) => Object.keys(data).length > 0, 'At least one field is required');

export const categoryIdParamsSchema = z.object({
  id: z.string(),
});

export const categoryResponseDtoSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  description: z.string().nullable(),
  discount: z.number(),
  created_at: z.string(),
  sort_order: z.number().int(),
});

export type CreateCategoryDto = z.infer<typeof createCategoryDtoSchema>;
export type UpdateCategoryDto = z.infer<typeof updateCategoryDtoSchema>;
export type CategoryResponseDto = z.infer<typeof categoryResponseDtoSchema>;
