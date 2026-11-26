import { FastifyInstance } from 'fastify';
import { categoryController } from '../controllers/category.controller';

export async function categoryRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', categoryController.getAll);
  app.get('/:id', categoryController.getById);
  app.post('/', categoryController.create);
  app.patch('/:id', categoryController.update);
  app.delete('/:id', categoryController.delete);
}
