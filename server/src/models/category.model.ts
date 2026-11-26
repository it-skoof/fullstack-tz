import { CategoryResponseDto, CreateCategoryDto, UpdateCategoryDto } from '../dto/category.dto';
import { db } from '../db';
import { notFound } from '../shared/errors/app-error';
import { PaginationQueryDto } from '../shared/http/pagination';

interface CategoryRow {
  id: number;
  name: string;
  description: string | null;
  discount: string | number;
  created_at: Date | string;
  sort_order: number;
}

const toDto = (row: CategoryRow): CategoryResponseDto => ({
  id: Number(row.id),
  name: row.name,
  description: row.description,
  discount: Number(row.discount),
  created_at: row.created_at instanceof Date
    ? row.created_at.toISOString().slice(0, 10)
    : String(row.created_at).slice(0, 10),
  sort_order: Number(row.sort_order),
});

export const categoryModel = {
  async findAll(pagination: PaginationQueryDto): Promise<CategoryResponseDto[]> {
    const rows = await db.any<CategoryRow>(
      `SELECT id, name, description, discount, created_at, sort_order
       FROM categories ORDER BY sort_order ASC, id ASC
       LIMIT $1 OFFSET $2`,
      [pagination.limit, pagination.offset],
    );
    return rows.map(toDto);
  },

  async count(): Promise<number> {
    const result = await db.one<{ count: string }>('SELECT COUNT(*)::text AS count FROM categories');
    return Number(result.count);
  },

  async findById(id: number): Promise<CategoryResponseDto> {
    const row = await db.oneOrNone<CategoryRow>(
      `SELECT id, name, description, discount, created_at, sort_order
       FROM categories WHERE id = $1`,
      [id],
    );
    if (!row) throw notFound('Category');
    return toDto(row);
  },

  async create(dto: CreateCategoryDto): Promise<CategoryResponseDto> {
    const row = await db.one<CategoryRow>(
      `INSERT INTO categories (name, description, discount, created_at, sort_order)
       VALUES ($1, $2, $3, COALESCE($4::date, CURRENT_DATE), $5)
       RETURNING id, name, description, discount, created_at, sort_order`,
      [dto.name, dto.description ?? null, dto.discount, dto.created_at ?? null, dto.sort_order],
    );
    return toDto(row);
  },

  async update(id: number, dto: UpdateCategoryDto): Promise<CategoryResponseDto> {
    const current = await this.findById(id);
    const values = {
      name: dto.name ?? current.name,
      description: dto.description === undefined ? current.description : dto.description,
      discount: dto.discount ?? current.discount,
      created_at: dto.created_at ?? current.created_at,
      sort_order: dto.sort_order ?? current.sort_order,
    };
    const row = await db.one<CategoryRow>(
      `UPDATE categories
       SET name = $2, description = $3, discount = $4, created_at = $5::date, sort_order = $6
       WHERE id = $1
       RETURNING id, name, description, discount, created_at, sort_order`,
      [id, values.name, values.description, values.discount, values.created_at, values.sort_order],
    );
    return toDto(row);
  },

  async delete(id: number): Promise<void> {
    const result = await db.result('DELETE FROM categories WHERE id = $1', [id]);
    if (result.rowCount === 0) throw notFound('Category');
  },
};
