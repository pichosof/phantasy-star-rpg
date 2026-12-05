import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { container } from '../src/di/container';
import { battleMapImage } from '../src/infra/discord/battle-map-image';
import { DiscordBattleMapPublisher } from '../src/infra/discord/battle-map-publisher';

import { createTestApi, type TestApi } from './helpers';

let api: TestApi;
beforeAll(async () => {
  api = await createTestApi();
});
afterAll(async () => api.close());

const base = '/api/gm/battle-maps';
const token = { playerId: 1, name: 'Rook & Co.', color: '#37558c', x: 2, y: 3 };
const drawn = {
  columns: 12,
  rows: 10,
  strokes: [
    {
      color: '#e4bb77',
      points: [
        [1, 1],
        [2, 4],
      ] as [number, number][],
    },
  ],
  tokens: [token],
};

describe('battle maps', () => {
  it('keeps drafts private, validates the grid, and requires an explicit send for each version', async () => {
    const publisher = vi
      .spyOn(DiscordBattleMapPublisher.prototype, 'publish')
      .mockResolvedValue('42');
    try {
      expect((await api.player({ method: 'GET', url: base })).statusCode).toBe(401);
      const created = await api.gm({
        method: 'POST',
        url: base,
        payload: { name: 'Sala Zero', columns: 12, rows: 10 },
      });
      expect(created.statusCode).toBe(201);
      const initial = created.json();
      const url = `${base}/${initial.id}`;
      expect((await api.player({ method: 'GET', url })).statusCode).toBe(401);
      expect(
        (await api.player({ method: 'POST', url: `${url}/publish`, payload: { version: 1 } }))
          .statusCode,
      ).toBe(401);
      expect(
        (
          await api.gm({
            method: 'PUT',
            url,
            payload: { version: 1, state: { ...drawn, tokens: [{ ...token, x: 12 }] } },
          })
        ).statusCode,
      ).toBe(400);
      const saved = await api.gm({ method: 'PUT', url, payload: { version: 1, state: drawn } });
      expect(saved.json()).toMatchObject({ version: 2, state: drawn, publishedVersion: null });
      expect(
        (await api.gm({ method: 'PUT', url, payload: { version: 1, state: drawn } })).statusCode,
      ).toBe(409);
      const publish = (version: number) =>
        api.gm({ method: 'POST', url: `${url}/publish`, payload: { version } });
      expect((await publish(2)).statusCode).toBe(422);
      await container.resolve('battleMaps').bind(initial.id, '123');
      expect((await publish(1)).statusCode).toBe(409);
      expect(publisher).not.toHaveBeenCalled();
      expect((await publish(2)).json()).toMatchObject({ publishedVersion: 2, messageId: '42' });
      expect(publisher).toHaveBeenLastCalledWith(
        expect.objectContaining({ version: 2, messageId: null }),
        '123',
      );
      const moved = { ...drawn, tokens: [{ ...token, x: 4 }] };
      const newer = await api.gm({ method: 'PUT', url, payload: { version: 2, state: moved } });
      expect(newer.json()).toMatchObject({ version: 3, state: moved, publishedVersion: 2 });
      expect(publisher).toHaveBeenCalledTimes(1);
      expect((await publish(3)).json()).toMatchObject({ publishedVersion: 3, messageId: '42' });
      expect(publisher).toHaveBeenLastCalledWith(
        expect.objectContaining({ version: 3, messageId: '42' }),
        '123',
      );
    } finally {
      publisher.mockRestore();
    }
  });

  it('renders the saved grid and tokens into a PNG', async () => {
    const png = await battleMapImage(drawn);
    expect(await sharp(png).metadata()).toMatchObject({ format: 'png', width: 432, height: 360 });
  });
});
