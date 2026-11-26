import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';

import { categoryRoutes } from './routes/category.routes';
import { productRoutes } from './routes/product.routes';
import { AppError } from './shared/errors/app-error';
import { dashboardRoutes } from './routes/dasboard.routes';

import { pgErrorMap } from './shared/errors/err.config';



export function buildApp() {
  const app = Fastify({
    logger: true
  });

  app.register(helmet);

  app.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  });

  app.get('/health', async () => ({ status: 'ok' }));

  app.register(categoryRoutes, { prefix: '/api/categories' });
  app.register(productRoutes, { prefix: '/api/products' });
  app.register(dashboardRoutes, {prefix: '/api/dashboard'})

  app.setNotFoundHandler((_request, reply) => {
    return reply.code(404).send({
      error: { code: 'ROUTE_NOT_FOUND', message: 'Route not found' },
    });
  });

  app.setErrorHandler((error, request, reply) => {

    if(error instanceof AppError){
      return reply.code(error.statusCode).send(error.message);

    }

    const code = typeof error === 'object' && error !== null && 'code' in error
      ? error.code
      : undefined;

    if (typeof code === 'string' && code in pgErrorMap) {
      const { status, message } = pgErrorMap[code as keyof typeof pgErrorMap];
      return reply.code(status).send({message})
    }
    return reply.code(500).send({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Internal server error',
      },
    });
  });

  return app;
}
