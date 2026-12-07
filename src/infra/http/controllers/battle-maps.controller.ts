import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';

import {
  battleMapVersion,
  battleMapState,
  createBattleMapInput,
  saveBattleMapInput,
} from '../../../core/use-cases/battle-maps/battle-maps.js';
import { container } from '../../../di/container.js';
import { battleMapImage } from '../../discord/battle-map-image.js';

const params = z.object({ id: z.coerce.number().int().positive() });
const sharedParams = z.object({ key: z.string().uuid() });
const sharedQuery = z.object({
  after: z
    .string()
    .regex(/^\d+-\d+$/)
    .max(36)
    .optional(),
});

export class BattleMapsController {
  list(_req: FastifyRequest, reply: FastifyReply) {
    reply.header('Cache-Control', 'private, no-store');
    return container.resolve('battleMaps').list();
  }

  get(req: FastifyRequest, reply: FastifyReply) {
    reply.header('Cache-Control', 'private, no-store');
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

  async preview(req: FastifyRequest, reply: FastifyReply) {
    await container.resolve('battleMaps').get(params.parse(req.params).id);
    const { state, combat } = await container
      .resolve('battleMaps')
      .playerView(battleMapState.parse(req.body));
    return reply
      .header('Cache-Control', 'no-store')
      .type('image/png')
      .send(await battleMapImage(state, combat));
  }

  async shared(req: FastifyRequest, reply: FastifyReply) {
    reply.header('Cache-Control', 'private, no-store');
    const { key } = sharedParams.parse(req.params);
    const { after } = sharedQuery.parse(req.query);
    const { state, combat, revision } = await container.resolve('battleMaps').sharedView(key);
    reply.header('X-Map-Revision', revision);
    if (after === revision) return reply.code(204).send();
    return reply.type('image/png').send(await battleMapImage(state, combat));
  }
}
