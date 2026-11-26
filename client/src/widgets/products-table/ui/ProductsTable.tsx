
import { useEffect, useMemo, useRef, useState } from 'react';


import {
  createColumnHelper,
  rowSelectionFeature,
  rowPaginationFeature,
  columnSizingFeature,
  columnResizingFeature,
  tableFeatures,
  useTable,
  RowSelectionState,
} from '@tanstack/react-table'

import type { Product } from '@/entities/product';
import {Muted, ProductName, ResizeTrigger, TableContainer, TableHead } from './table.style';
import { Badge, Text } from '@radix-ui/themes';
import { EmptyState } from '@/shared/ui/EmptyState';
import { PageLoader } from '@/shared/ui/PageLoader';
import { useObserver } from '../lib/useObserver';
import { formatRub } from '../model/format';



type Props = {
  rows: Product[];
  loading: boolean;

  pageSize: number;
  isFetchingNextPage: boolean;
  isFetching: boolean;
  hasNextPage: boolean;
  onLoadMore: () => Promise<unknown>;
  onSelectionChange: (rows: Product[]) => void;
};


const features = tableFeatures({
  rowPaginationFeature,
  columnSizingFeature,
  columnResizingFeature,
  rowSelectionFeature,
})

const columnHelper = createColumnHelper<typeof features, Product>();
export function ProductsTable({
  rows,
  loading,
  pageSize,
  isFetchingNextPage,
  hasNextPage,
  onLoadMore,
  onSelectionChange

}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const observerTarget = useRef<HTMLTableRowElement>(null);
  const [rowSelection, setSelectedRows] = useState<RowSelectionState>({});

  useObserver({
    observerTarget,
    hasNextPage,
    isFetchingNextPage,
    fetchFn: onLoadMore
  })

  useEffect(() => {
  const selectedRows = table
    .getSelectedRowModel()
    .rows
    .map(row => row.original);

   onSelectionChange(selectedRows);
}, [rowSelection, rows]);

  const columns = useMemo(() => {
    return columnHelper.columns([
      columnHelper.accessor('id', {
          header: () => <span/>,
          size: 30,
          maxSize: 30,
          cell: ({row}) => <input type="checkbox"
                checked={row.getIsSelected()}
                disabled={!row.getCanSelect()}
                onChange={row.getToggleSelectedHandler()}
          />
      }),
      columnHelper.accessor('name', {
        header: 'Товар',
        enableResizing: true,
        minSize: 250,
        cell: ({row}) => <ProductName>
          <Text>{row.original.name}</Text>
          <Muted>{row.original.sku}</Muted>
        </ProductName>,
      }),
      columnHelper.accessor('price', {
        header: 'Цена',
        size: 100,
        maxSize: 100,
        enableResizing: true,
        cell: (info) => formatRub(info.getValue()),
      }),
      columnHelper.accessor('category_name', {
        header: 'Категория',
        minSize: 200,
        maxSize: 200,
        enableResizing: true,
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('stock', {
        header: 'Остаток',
        size: 100,
        cell: ({row}) => {
          const value = Number(row.original.stock);
          return <Badge size="1" variant="soft" color={
              value > 5
                ? 'green'
                : value > 0
                  ? 'orange'
                  : 'red'
            }>
          {row.original.stock} шт.
        </Badge>
        }
      })

    ])
  }, [])

  const table = useTable({
    features,
    columns,
    data: rows,
    columnResizeMode: "onChange",
    columnResizeDirection: "ltr",
    state: {
      rowSelection
    },
    initialState: {
      pagination: {pageIndex: 0, pageSize: pageSize}
    },
    onRowSelectionChange: setSelectedRows,
    enableMultiRowSelection: false
  })

  if(!rows.length && !loading){

    return <EmptyState>Товары отсутствуют</EmptyState>
  }

  if(loading){
    return <PageLoader/>
  }


  return (

      <TableContainer
        ref={containerRef}
      >
        <table style={{width: table.getCenterTotalSize(), minWidth: '100%'}}>
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <th style={{width: header.getSize()}} key={header.id} colSpan={header.colSpan}>
                      <table.FlexRender header={header} />
                      {header.column.columnDef.enableResizing && 
                      <ResizeTrigger
                        onDoubleClick={() => header.column.resetSize()}
                        onMouseDown={header.getResizeHandler()}
                        onTouchStart={header.getResizeHandler()}
                      />}
                    </th>
                  )
                })}
              </tr>
            ))}
          </TableHead>

          <tbody>
              {table.getRowModel().rows.map((row) => {
                  return (
                    <tr key={row.id}>
                      {row.getAllCells().map((cell) => {
                        return (
                          <td key={cell.id}>
                            <table.FlexRender cell={cell} />
                          </td>
                        )
                      })}
                    </tr>
                  )
              })}
              {hasNextPage && (
                  <tr ref={observerTarget}>
                    <td colSpan={columns.length}>
                      {isFetchingNextPage
                        ? 'Загрузка...'
                        : 'Прокрутите для загрузки'}
                    </td>
                  </tr>
                )}

          </tbody>
          
        </table>
      </TableContainer>

  );
}
