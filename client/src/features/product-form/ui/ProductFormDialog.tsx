import { Button, Dialog, Flex, Text, TextField } from '@radix-ui/themes';
import type { Product } from '@/entities/product';
import { useProductForm } from '../model/useProductForm';
import { useMutation } from '@tanstack/react-query';
import { productQueries } from '@/entities/product/api/queries';
import { Controller } from 'react-hook-form';
import { Field } from './form.style';
import { Select } from '@/shared/ui/Select';
import { useToast } from '@/shared/ui/Toast/useToast';
import { useEffect } from 'react';


interface Props {
  open: boolean;
  product?: Product;
  categories: {value: string, label: string}[];
  onOpenChange: (open: boolean) => void;
}

export function ProductFormDialog({ open, product, categories, onOpenChange }: Props) {
  const { register, toPayload, handleSubmit, control, errors } = useProductForm(product);
  const {toast} = useToast();
  const save = useMutation(productQueries.save());
  const create = useMutation(productQueries.create());
  const isPending = save.isPending || create.isPending;

  const submit = () => {
    const payload = toPayload();
    if (product?.id) save.mutate({ id: product.id, data: payload }, { onSuccess: () => {onOpenChange(false); toast({title: 'Товар создан', type: "success"})} });
    else {
      create.mutate(payload, { onSuccess: () => {onOpenChange(false); toast({title: 'Товар создан', type: "success"})} })
    };
  };

  useEffect(() => {
    
    if(save.error || create.error){
        const err = save.error || create.error;
        
        toast({title: err?.message ?? 'err', type: "error"})

    }

  }, [save.error, create.error])

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content maxWidth="480px">
        <Dialog.Title>{product ? 'Редактировать товар' : 'Новый товар'}</Dialog.Title>
        <Dialog.Description size="2" color="gray" mb="4">
          Укажите основные данные товара.
        </Dialog.Description>
        <form onSubmit={handleSubmit(submit)}>
          <Flex direction="column" gap="3">
            <Field>
              Категория
              <Controller
                name="category_id"
                control={control}
                rules={{ validate: (value) => value > 0 || 'Выберите категорию' }}
                render={({ field }) => (
                    <Select
                        value={field.value}
                        onChange={(value) => {field.onChange(Number(value))}}
                        placeholder='Выберите категорию'
                        items={categories}
                    
                    />
                )}
              />
              {errors.category_id && <Text color="red" size="1">{errors.category_id.message}</Text>}
            </Field>
            <Field>
              Название
              <TextField.Root placeholder="Например, Клавиатура" {...register('name', { required: 'Укажите название' })} />
              {errors.name && <Text color="red" size="1">{errors.name.message}</Text>}
            </Field>
            <Field>
              Артикул (SKU)
              <TextField.Root placeholder="KB-001" {...register('sku', { required: 'Укажите артикул' })} />
              {errors.sku && <Text color="red" size="1">{errors.sku.message}</Text>}
            </Field>
            <Flex gap="3">
              <Field>
                Цена
                <TextField.Root type="number" min="0" step="0.01" placeholder="0.00" {...register('price', { required: 'Укажите цену', min: { value: 0, message: 'Цена не может быть отрицательной' } })} />
                {errors.price && <Text color="red" size="1">{errors.price.message}</Text>}
              </Field>
              <Field>
                Остаток
                <TextField.Root type="number" min="0" step="1" {...register('stock', { required: true, min: { value: 0, message: 'Остаток не может быть отрицательным' } })} />
                {errors.stock && <Text color="red" size="1">{errors.stock.message}</Text>}
              </Field>
            </Flex>
            <Flex justify="end" gap="2" mt="2">
              <Dialog.Close>
                <Button type="button" variant="soft" color="gray">Отмена</Button>
              </Dialog.Close>
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Сохранение…' : 'Сохранить'}
              </Button>
            </Flex>
          </Flex>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
}
