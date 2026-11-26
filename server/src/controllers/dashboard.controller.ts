import type {
  FastifyReply,
  FastifyRequest,
} from 'fastify';

import { dashboardModel } from '../models/dashboard.model';
import { dashboardResponseDtoSchema } from '../dto/dashboard.dto';

export const dashboardController = {
  async getOverview(
    _request: FastifyRequest,
    reply: FastifyReply,
  ) {
    const data = await dashboardModel.getOverview();
    const parsed = dashboardResponseDtoSchema.parse(data)
    return reply.send({
      ...parsed
    });
  },
};