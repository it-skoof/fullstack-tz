import { useQuery } from '@tanstack/react-query';
import { Badge, Button,Flex, Grid, Text } from '@radix-ui/themes';
import { LuBoxes, LuChartNoAxesCombined, LuLayers3, LuPackage, LuRefreshCw } from 'react-icons/lu';
import { dashboardQueries } from '../api/queries';
import { PageLoader } from '@/shared/ui/PageLoader';
import { PageHeader } from '@/shared/ui/PageHeader';
import { StatCard } from './StatCard';
import { Bar, CategoryRow, IconTile, ListRow, Page, ProductMeta, SectionSub, SectionTitle, StatBox, Track } from './dashboard.style';
import { money } from '../model/format';
import { List } from '@/shared/ui/List';
import { useMemo } from 'react';



export function DashboardPage() {
  const { data, isLoading, refetch } = useQuery(dashboardQueries.overview());
  const maxStock = useMemo(() => {
    if(data?.stock_by_category){
      return Math.max(1, ...data?.stock_by_category.map((item) => item.stock));
    }
    return 0;
  }, [data]);
  const lowStock = useMemo(() => {
    if(data?.recent_products){
      return data?.recent_products.filter((product) => product.stock <= 5).sort((a, b) => a.stock - b.stock).slice(0, 5)
    }
    return [];

  }, [data]);
  const latestProducts = useMemo(() => {
    if(data?.recent_products){
      return [...data?.recent_products].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5)
    }
    return [];

  }, [data]);
  if (isLoading) return <Page><PageLoader /></Page>;
  return (
    <Page>
      <PageHeader
        eyebrow='ОБЗОР СИСТЕМЫ'
        title='Панель управления'
        desc='Ключевые показатели и состояние товарных запасов'
        actions={
          <Button variant="soft" color="gray" onClick={() => refetch()} disabled={isLoading}>
            <LuRefreshCw /> Обновить
          </Button>
        }
      />
      <Grid columns={{initial: "2", md: "4"}} gap="4">

        <StatCard
          tone="#5e72e4"
          icon={LuPackage}
          top='Каталог'
          label='Всего товаров'
          desc='В ассортименте'
          badgeColor="indigo"
          value={data?.summary.total_products.toLocaleString('ru-RU') ?? 0}
        />
        <StatCard
          tone="#11cdef"
          icon={LuLayers3}
          top='Группы'
          label='Категории'
          desc='Активные категории'
          badgeColor="cyan"
          value={data?.summary.total_categories.toLocaleString('ru-RU') ?? 0}
        />
        <StatCard
          tone="#2dce89"
          icon={LuBoxes}
          top='Склад'
          label='Единиц на складе'
          desc='Суммарный остаток'
          badgeColor="green"
          value={data?.summary.total_stock.toLocaleString('ru-RU') ?? 0}
        />
        <StatCard
          tone="#fb6340"
          icon={LuChartNoAxesCombined}
          label='Стоимость запасов'
          top='Оценка'
          desc='Цена × остаток'
          badgeColor="orange"
          value={money(data?.summary.inventory_value ?? 0)}
        />
      </Grid>

      <Grid columns={{initial: "1", md: "2"}} gap="4">
        <List 
          title='Остатки по категориям' 
          desc='Распределение товарных единиц на складе'
          icon={<IconTile $tone="#5e72e4"><LuChartNoAxesCombined /></IconTile>}
        >
            {data?.stock_by_category.map((category, index) => (
              <CategoryRow key={category.category_id}>
                <div>
                  <Text size="2" weight="medium">{category.category_name}</Text>
                  <ProductMeta>{category.products} товаров</ProductMeta>
                </div>
                <Track><Bar $width={(category.stock / maxStock) * 100} $index={index} /></Track>
                <Text size="2" weight="bold" align="right">{category.stock}</Text>
              </CategoryRow>
            ))}
            {!data && <Text color="gray" size="2">Нет категорий</Text>}
        </List>
        <List 
          title='Последние поступления' 
          desc='Недавно добавленные товары'
          icon={<Badge color="green" variant="soft">{latestProducts.length} позиций</Badge>}
        >
            {latestProducts.map((product) => (
            <ListRow key={product.id}>
              <div>
                <Text size="2" weight="medium">{product.name}</Text>
                <ProductMeta>{product.sku} · {product.category_name}</ProductMeta>
              </div>
              <div style={{ textAlign: 'right' }}>
                <Text size="2" weight="bold">{money(product.price)}</Text>
                <ProductMeta>{new Date(product.created_at).toLocaleDateString('ru-RU')}</ProductMeta>
              </div>
            </ListRow>
          ))}
          {latestProducts.length === 0 && <Text color="gray" size="2">Нет товаров</Text>}
        </List>
      </Grid>

      <StatBox>
        <Flex justify="between" align="center" mb="2">
          <div><SectionTitle>Контроль остатков</SectionTitle><SectionSub>Товары, которые заканчиваются или отсутствуют</SectionSub></div>
          <Badge color={lowStock?.length ? 'orange' : 'green'} variant="soft">{lowStock?.length ?? 0} позиций</Badge>
        </Flex>
        {(lowStock?.length && data) ? lowStock.map((product) => (
          <ListRow key={product.id}>
            <div><Text size="2" weight="medium">{product.name}</Text><ProductMeta>{product.sku} · {product.category_name}</ProductMeta></div>
            <Badge color={product.stock === 0 ? 'red' : 'orange'} variant="soft">{product.stock === 0 ? 'Нет в наличии' : `${product.stock} шт.`}</Badge>
          </ListRow>
        )) : <Text color="gray" size="2">Все товарные остатки в норме.</Text>}
      </StatBox>
    </Page>
  );
}
