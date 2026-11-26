import { db } from '../db';
import { notFound } from '../shared/errors/app-error';
import {
  CreateProductDto,
  ProductListQueryDto,
  ProductResponseDto,
  UpdateProductDto,
} from '../dto/product.dto';

interface ProductRow {
  id: number;
  category_id: number;
  category_name: string;
  name: string;
  sku: string;
  price: string | number;
  created_at: Date | string;
  stock: number;
}

const selectWithCategory = `
  SELECT p.id, p.category_id, c.name AS category_name, p.name, p.sku,
         p.price, p.created_at, p.stock
  FROM products p
  JOIN categories c ON c.id = p.category_id
`;

const toDto = (row: ProductRow): ProductResponseDto => ({
  id: Number(row.id),
  category_id: Number(row.category_id),
  category_name: row.category_name,
  name: row.name,
  sku: row.sku,
  price: Number(row.price),
  created_at: row.created_at instanceof Date
    ? row.created_at.toISOString().slice(0, 10)
    : String(row.created_at).slice(0, 10),
  stock: Number(row.stock),
});

export const productModel = {
  async findAll(query: ProductListQueryDto): Promise<ProductResponseDto[]> {
    const rows = await db.any<ProductRow>(
      `${selectWithCategory}
       WHERE ($1::integer IS NULL OR p.category_id = $1)
       ORDER BY p.id DESC LIMIT $2 OFFSET $3`,
      [query.category_id ?? null, query.limit, query.offset],
    );
    return rows.map(toDto);
  },

  async count(categoryId?: number): Promise<number> {
    const result = await db.one<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM products
       WHERE ($1::integer IS NULL OR category_id = $1)`,
      [categoryId ?? null],
    );
    return Number(result.count);
  },

  async findById(id: number): Promise<ProductResponseDto> {
    const row = await db.oneOrNone<ProductRow>(
      `${selectWithCategory} WHERE p.id = $1`,
      [id],
    );
    if (!row) throw notFound('Product');
    return toDto(row);
  },

  async create(dto: CreateProductDto): Promise<ProductResponseDto> {
    const row = await db.one<ProductRow>(
      `WITH inserted AS (
         INSERT INTO products (category_id, name, sku, price, created_at, stock)
         VALUES ($1, $2, $3, $4, COALESCE($5::date, CURRENT_DATE), $6)
         RETURNING *
       )
       SELECT i.id, i.category_id, c.name AS category_name, i.name, i.sku,
              i.price, i.created_at, i.stock
       FROM inserted i JOIN categories c ON c.id = i.category_id`,
      [dto.category_id, dto.name, dto.sku, dto.price, dto.created_at ?? null, dto.stock],
    );
    return toDto(row);
  },

  async update(id: number, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const current = await this.findById(id);
    const values = {
      category_id: dto.category_id ?? current.category_id,
      name: dto.name ?? current.name,
      sku: dto.sku ?? current.sku,
      price: dto.price ?? current.price,
      created_at: dto.created_at ?? current.created_at,
      stock: dto.stock ?? current.stock,
    };
    await db.none(
      `UPDATE products
       SET category_id = $2, name = $3, sku = $4, price = $5, created_at = $6::date, stock = $7
       WHERE id = $1`,
      [id, values.category_id, values.name, values.sku, values.price, values.created_at, values.stock],
    );
    return this.findById(id);
  },

  async delete(id: number): Promise<void> {
    const result = await db.result('DELETE FROM products WHERE id = $1', [id]);
    if (result.rowCount === 0) throw notFound('Product');
  },
};
