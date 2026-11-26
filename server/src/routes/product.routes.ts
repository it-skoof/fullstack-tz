import { FastifyInstance } from 'fastify';
import { productController } from '../controllers/product.controller';

export async function productRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', productController.getAll);
  app.get('/:id', productController.getById);
  app.post('/', productController.create);
  app.patch('/:id', productController.update);
  app.delete('/:id', productController.delete);
}
