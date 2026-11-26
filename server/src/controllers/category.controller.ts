import { FastifyReply, FastifyRequest } from 'fastify';
import { categoryModel } from '../models/category.model';
import {
  categoryIdParamsSchema,
  createCategoryDtoSchema,
  updateCategoryDtoSchema,
} from '../dto/category.dto';
import { parseOrThrow } from '../shared/http/validate';
import { paginationQuerySchema } from '../shared/http/pagination';

export const categoryController = {
  async getAll(request: FastifyRequest, reply: FastifyReply) {
    const query = parseOrThrow(paginationQuerySchema, request.query);
    const [items, total] = await Promise.all([
      categoryModel.findAll(query),
      categoryModel.count(),
    ]);
    return reply.send({ items, total, ...query });
  },

  async getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = parseOrThrow(categoryIdParamsSchema, request.params);
    const result = await categoryModel.findById(+id)
    return reply.send({ ...result });
  },

  async create(request: FastifyRequest, reply: FastifyReply) {
    const dto = parseOrThrow(createCategoryDtoSchema, request.body);
    const data = await categoryModel.create(dto);
    return reply.code(201).send({ data });
  },

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = parseOrThrow(categoryIdParamsSchema, request.params);
    const dto = parseOrThrow(updateCategoryDtoSchema, request.body);
    return reply.send({ data: await categoryModel.update(+id, dto) });
  },

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = parseOrThrow(categoryIdParamsSchema, request.params);
    await categoryModel.delete(+id);
    return reply.code(204).send();
  },
};
