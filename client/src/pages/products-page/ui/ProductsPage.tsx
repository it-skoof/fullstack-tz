import { useState } from 'react';
import { Badge, Button, Flex, Heading, IconButton, Tooltip } from '@radix-ui/themes';
import { LuPencil, LuTrash2 } from 'react-icons/lu';
import { useMutation } from '@tanstack/react-query';
import { ProductsTable } from '@/widgets/products-table';
import { ProductFormDialog } from '@/features/product-form';
import { useProductTable } from '../model/useProductTable';
import { Page, Panel, Toolbar, ErrorText } from './page.style';
import { productQueries } from '@/entities/product/api/queries';
import type { Product } from '@/entities/product';
import { useProductModal } from '../model/useProductModal';
import { PageHeader } from '@/shared/ui/PageHeader';
import { useCategories } from '../model/useCategories';
import { Select } from '@/shared/ui/Select';


export function ProductsPage() {
  const {loadingCategories, categories, category_id, setCategoryId} = useCategories();
  const {isLoading, isFetchingNextPage, total, fetchNextPage, hasNextPage, products, pageSize, isFetching} = useProductTable(category_id);
  const modal = useProductModal();

  const [selectedRows, setSelectedRows] = useState<Product[]>([]);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const { mutateAsync: remove, isPending: isDeleting } = useMutation(productQueries.delete());
  const handleDelete = async () => {
    if (!selectedRows.length) return;
    setDeleteError(null);
    try {
      await Promise.all(selectedRows.map((product) => remove(product.id)));
      setSelectedRows([]);
    } catch {
      setDeleteError('Не удалось удалить часть выбранных товаров. Проверьте соединение и повторите попытку.');
    }
  };

  const handleEdit = () => {
    if (selectedRows.length === 1) modal.openEdit(selectedRows[0]);
  };


  

  return (
    <Page>
      <PageHeader
        eyebrow='УПРАВЛЕНИЕ КАТАЛОГОМ'
        title='Товары'
        desc='Управляйте ассортиментом и остатками на складе'
        actions={
          <Button size="3" onClick={modal.openCreate}><span>＋</span> Добавить товар</Button>
        }
      />

      <Panel>
        <Toolbar>
          <Flex align="center" gap="2" wrap="wrap">
            <Heading size="3">Все товары</Heading>
            <Badge color="gray" variant="soft">{total}</Badge>
            {selectedRows.length > 0 && <Badge color="indigo" variant="soft">Выбрано: {selectedRows.length}</Badge>}
          </Flex>
          <Flex align="center" gap="2" wrap="wrap" justify="end">
            <Select
                loading={loadingCategories}
                value={String(category_id)}
                placeholder='Все категории'
                defaultValue='all'
                onChange={(value) => {
                  setCategoryId(value)
                  setSelectedRows([])
                }}
                items={categories}
            />


            {selectedRows.length > 0 && (
              <Flex align="center" gap="1">
                <Tooltip content={selectedRows.length === 1 ? 'Редактировать выбранный товар' : 'Для редактирования выберите одну строку'}>
                  <span>
                    <IconButton
                      variant="soft"
                      color="gray"
                      disabled={selectedRows.length !== 1}
                      aria-label="Редактировать выбранный товар"
                      onClick={handleEdit}
                    ><LuPencil /></IconButton>
                  </span>
                </Tooltip>
                <Tooltip content={`Удалить выбранные товары (${selectedRows.length})`}>
                  <IconButton
                    variant="soft"
                    color="red"
                    disabled={isDeleting}
                    aria-label="Удалить выбранные товары"
                    onClick={() => void handleDelete()}
                  ><LuTrash2 /></IconButton>
                </Tooltip>
              </Flex>
            )}
          </Flex>
        </Toolbar>

        {deleteError && <ErrorText role="alert">{deleteError}</ErrorText>}
        <ProductsTable
            rows={products}
            loading={isLoading}
            pageSize={pageSize}
            isFetchingNextPage={isFetchingNextPage}
            isFetching={isFetching}
            hasNextPage={!!hasNextPage}
            onLoadMore={() => fetchNextPage()}
            onSelectionChange={setSelectedRows}
        />
      </Panel>

      <ProductFormDialog
        open={modal.dialogOpen}
        product={modal.editingProduct}
        categories={categories}
        onOpenChange={modal.setDialogOpen}
      />
    </Page>
  );
}
