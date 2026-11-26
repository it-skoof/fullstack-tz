import { useEffect } from 'react';
import type { Product, ProductPayload } from '@/entities/product';
import { useForm } from 'react-hook-form';

export interface ProductFormValues {
  category_id: number;
  name: string;
  sku: string;
  price: string;
  stock: string;
}

const emptyValues: ProductFormValues = {
  category_id: 0,
  name: '',
  sku: '',
  price: '',
  stock: '0',
};

export function useProductForm(product?: Product) {
  const { register, reset, getValues, handleSubmit, control, formState: { errors } } = useForm<ProductFormValues>({
    defaultValues: emptyValues,
  });

  useEffect(() => {
    reset(product ? {
      category_id: Number(product.category_id),
      name: product.name,
      sku: product.sku,
      price: String(product.price),
      stock: String(product.stock),
    } : emptyValues);
  }, [product, reset]);

  const toPayload = (): ProductPayload => ({
    category_id: Number(getValues().category_id),
    name: getValues().name.trim(),
    sku: getValues().sku.trim(),
    price: Number(getValues().price),
    stock: Number(getValues().stock),
  });

  return { register, toPayload, handleSubmit, control, errors };
}
