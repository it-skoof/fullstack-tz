import { FastifyRequest } from 'fastify';
import { ZodTypeAny, z } from 'zod';
import { badRequest } from '../errors/app-error';

export function parseOrThrow<TSchema extends ZodTypeAny>(
  schema: TSchema,
  input: unknown,
): z.output<TSchema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw badRequest(JSON.stringify(result.error.flatten()));
  }
  return result.data;
}

export function parseRequest<TSchema extends ZodTypeAny>(
  schema: TSchema,
  request: FastifyRequest,
  source: 'body' | 'params' | 'query' = 'body',
): z.output<TSchema> {
  return parseOrThrow(schema, request[source]);
}
