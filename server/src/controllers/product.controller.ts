import { FastifyReply, FastifyRequest } from 'fastify';
import { productModel } from '../models/product.model';
import {
  createProductDtoSchema,
  productIdParamsSchema,
  productListQuerySchema,
  updateProductDtoSchema,
} from '../dto/product.dto';
import { parseOrThrow } from '../shared/http/validate';

export const productController = {
  async getAll(request: FastifyRequest, reply: FastifyReply) {
    const query = parseOrThrow(productListQuerySchema, request.query);
    const [items, total] = await Promise.all([
      productModel.findAll(query),
      productModel.count(query.category_id),
    ]);
    return reply.send({ items, total, ...query });
  },

  async getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = parseOrThrow(productIdParamsSchema, request.params);
    const result = await productModel.findById(+id);
    return reply.send({ ...result });
  },

  async create(request: FastifyRequest, reply: FastifyReply) {
    const dto = parseOrThrow(createProductDtoSchema, request.body);
    const data = await productModel.create(dto);
    return reply.code(201).send({ data });
  },

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = parseOrThrow(productIdParamsSchema, request.params);
    const dto = parseOrThrow(updateProductDtoSchema, request.body);
    return reply.send({ data: await productModel.update(+id, dto) });
  },

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = parseOrThrow(productIdParamsSchema, request.params);
    await productModel.delete(+id);
    return reply.code(204).send();
  },
};
