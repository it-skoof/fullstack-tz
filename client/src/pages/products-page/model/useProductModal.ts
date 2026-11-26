import type { Product } from '@/entities/product';
import { useState } from 'react'

export const useProductModal = () => {
  const [editingProduct, setEditingProduct] = useState<Product>();
  const [dialogOpen, setDialogOpen] = useState(false);
  const openCreate = () => {
    setEditingProduct(undefined);
    setDialogOpen(true);
  };
  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setDialogOpen(true);
  };
  return {
    editingProduct,
    dialogOpen,
    openCreate,
    openEdit,
    setDialogOpen,
  }
}
