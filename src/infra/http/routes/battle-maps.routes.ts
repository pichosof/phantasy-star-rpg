import type { FastifyInstance } from 'fastify';

import { BattleMapsController } from '../controllers/battle-maps.controller.js';

export async function battleMapsRoutes(app: FastifyInstance) {
  const ctrl = new BattleMapsController();
  app.get(
    '/api/battle-maps/shared/:key',
    { schema: { tags: ['Battle Maps'] } },
    ctrl.shared.bind(ctrl),
  );
  const gm = { schema: { tags: ['GM'], security: [{ ApiKeyAuth: [] }] } };
  app.get('/api/gm/battle-maps', app.withGM(gm), ctrl.list.bind(ctrl));
  app.post('/api/gm/battle-maps', app.withGM(gm), ctrl.create.bind(ctrl));
  app.get('/api/gm/battle-maps/:id', app.withGM(gm), ctrl.get.bind(ctrl));
  app.put('/api/gm/battle-maps/:id', app.withGM(gm), ctrl.save.bind(ctrl));
  app.post('/api/gm/battle-maps/:id/preview', app.withGM(gm), ctrl.preview.bind(ctrl));
  app.post('/api/gm/battle-maps/:id/publish', app.withGM(gm), ctrl.publish.bind(ctrl));
}
