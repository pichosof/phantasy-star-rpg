import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';

import {
  battleMapVersion,
  createBattleMapInput,
  saveBattleMapInput,
} from '../../../core/use-cases/battle-maps/battle-maps.js';
import { container } from '../../../di/container.js';

const params = z.object({ id: z.coerce.number().int().positive() });

export class BattleMapsController {
  list() {
    return container.resolve('battleMaps').list();
  }

  get(req: FastifyRequest) {
    return container.resolve('battleMaps').get(params.parse(req.params).id);
  }

  async create(req: FastifyRequest, reply: FastifyReply) {
    const created = await container
      .resolve('battleMaps')
      .create(createBattleMapInput.parse(req.body));
    return reply.code(201).send(created);
  }

  save(req: FastifyRequest) {
    return container
      .resolve('battleMaps')
      .save(params.parse(req.params).id, saveBattleMapInput.parse(req.body));
  }

  publish(req: FastifyRequest) {
    return container
      .resolve('battleMaps')
      .publish(params.parse(req.params).id, battleMapVersion.parse(req.body).version);
  }
}
