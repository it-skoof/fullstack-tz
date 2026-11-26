import { db } from '../db';

import type { DashboardResponseDto } from '../dto/dashboard.dto'

export const dashboardModel = {
  async getOverview(): Promise<DashboardResponseDto> {
    const summary = await db.one<DashboardResponseDto['summary']>(`
      SELECT
        (SELECT COUNT(*)::int FROM products) AS total_products,
        (SELECT COUNT(*)::int FROM categories) AS total_categories,
        COALESCE((SELECT SUM(stock) FROM products), 0)::int AS total_stock,
        COALESCE((SELECT SUM(price * stock) FROM products), 0)::numeric
          AS inventory_value,
        (SELECT COUNT(*)::int FROM products WHERE stock <= 5)
          AS low_stock_count
    `);

    const stockByCategory = await db.manyOrNone<
      DashboardResponseDto['stock_by_category'][number]
    >(`
      SELECT
        c.id AS category_id,
        c.name AS category_name,
        COALESCE(SUM(p.stock), 0)::int AS stock,
        COUNT(p.id)::int AS products
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id, c.name
      ORDER BY c.sort_order ASC, c.id ASC
    `);

    const recentProducts = await db.manyOrNone<
      DashboardResponseDto['recent_products'][number]
    >(`
      SELECT
        p.id,
        p.name,
        p.sku,
        c.name AS category_name,
        p.price,
        p.stock,
        p.created_at::text AS created_at
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      ORDER BY p.created_at DESC, p.id DESC
      LIMIT 5
    `);

    return {
      summary: {
        ...summary,
        inventory_value: Number(summary.inventory_value),
      },
      stock_by_category: stockByCategory,
      recent_products: recentProducts.map((product) => ({
        ...product,
        price: Number(product.price),
      })),
    };
  },
};