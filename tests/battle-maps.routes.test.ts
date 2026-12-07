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
        undefined,
      );
      const moved = { ...drawn, tokens: [{ ...token, x: 4 }] };
      const newer = await api.gm({ method: 'PUT', url, payload: { version: 2, state: moved } });
      expect(newer.json()).toMatchObject({ version: 3, state: moved, publishedVersion: 2 });
      expect(publisher).toHaveBeenCalledTimes(1);
      expect((await publish(3)).json()).toMatchObject({ publishedVersion: 3, messageId: '42' });
      expect(publisher).toHaveBeenLastCalledWith(
        expect.objectContaining({ version: 3, messageId: '42' }),
        '123',
        undefined,
      );
    } finally {
      publisher.mockRestore();
    }
  });

  it('renders the saved grid and tokens into a PNG', async () => {
    const png = await battleMapImage(drawn);
    expect(await sharp(png).metadata()).toMatchObject({ format: 'png', width: 432, height: 360 });
  });

  it('creates a single saved map with the finished draft and leaves it private', async () => {
    const { body, ...created } = await api.gm({
      method: 'POST',
      url: base,
      payload: {
        name: 'Prepared map',
        state: {
          ...drawn,
          marks: [{ kind: 'wall', color: '#e4bb77', from: [1, 1], to: [1, 4] }],
          terrain: [{ id: 'well-one', kind: 'well', x: 5, y: 5, width: 1, height: 1, turn: 0 }],
          fog: [0],
          shareKey: crypto.randomUUID(),
        },
      },
    });
    expect(created.statusCode).toBe(201);
    const map = JSON.parse(body);
    const saved = await api.gm({ method: 'GET', url: `${base}/${map.id}` });
    expect(saved.json()).toMatchObject({
      version: 1,
      publishedVersion: null,
      state: {
        ...drawn,
        marks: [expect.objectContaining({ kind: 'wall' })],
        terrain: [expect.objectContaining({ kind: 'well' })],
        fog: [0],
      },
    });
    expect(saved.json().state.shareKey).toBeUndefined();
    expect(
      (
        await api.gm({
          method: 'POST',
          url: base,
          payload: { name: 'Invalid draft', state: { ...drawn, tokens: [{ ...token, x: 12 }] } },
        })
      ).statusCode,
    ).toBe(400);
  });

  it('creates generated terrain atomically and uses its saved edits in the player and Discord image', async () => {
    const generation = {
      version: 2,
      preset: 'coast',
      seed: 314,
      density: 50,
      routeWidth: 2,
      openSpace: 30,
      water: 60,
      columns: 10,
      rows: 8,
      features: { dens: 2, wells: 1, cliffs: 3, ruins: 1, houseDensity: 55 },
      landform: 'rugged',
      decor: ['cactus', 'rock', 'reeds', 'shipwreck'],
    };
    const terrain = [
      { id: 'gen-0', kind: 'shallow', x: 0, y: 0, width: 2, height: 1, turn: 0 },
      { id: 'gen-1', kind: 'cactus', x: 3, y: 2, width: 1, height: 1, turn: 0 },
      { id: 'gen-2', kind: 'shipwreck', x: 5, y: 3, width: 3, height: 2, turn: 1 },
    ];
    const payload = { name: 'Coast from a seed', columns: 10, rows: 8, generation, terrain };
    const bad = await api.gm({
      method: 'POST',
      url: base,
      payload: { ...payload, terrain: [{ ...terrain[0], x: 9 }] },
    });
    expect(bad.statusCode).toBe(400);
    const tooManyWells = await api.gm({
      method: 'POST',
      url: base,
      payload: {
        ...payload,
        generation: { ...generation, features: { ...generation.features, wells: 13 } },
      },
    });
    expect(tooManyWells.statusCode).toBe(400);
    const created = await api.gm({ method: 'POST', url: base, payload });
    expect(created.statusCode).toBe(201);
    const map = created.json();
    expect(map.state).toMatchObject({ terrain, generation });
    const key = crypto.randomUUID();
    const state = {
      ...map.state,
      shareKey: key,
      fog: [1],
      terrain: [{ ...terrain[0], kind: 'deep' }, ...terrain.slice(1)],
    };
    const saved = await api.gm({
      method: 'PUT',
      url: `${base}/${map.id}`,
      payload: { version: map.version, state },
    });
    expect(saved.statusCode).toBe(200);
    expect(saved.json().state).toMatchObject({ terrain: state.terrain, generation });
    const player = await api.player({ method: 'GET', url: `/api/battle-maps/shared/${key}` });
    expect(player.statusCode).toBe(200);
    expect(player.rawPayload.equals(await battleMapImage(state))).toBe(true);
    const image = sharp(player.rawPayload);
    async function pixel(x: number) {
      const bytes = await image
        .clone()
        .extract({ left: x, top: 18, width: 1, height: 1 })
        .raw()
        .toBuffer();
      return [...bytes.subarray(0, 3)];
    }
    expect(await pixel(8)).toEqual([37, 77, 112]);
    expect(await pixel(44)).toEqual([11, 17, 28]);
  });

  it('renders a calibrated background behind opaque fog', async () => {
    const bytes = await sharp({
      create: { width: 24, height: 24, channels: 3, background: '#e60000' },
    })
      .jpeg()
      .toBuffer();
    const png = await battleMapImage({
      ...drawn,
      strokes: [],
      tokens: [],
      fog: [1],
      background: { jpeg: bytes.toString('base64'), x: 0, y: 0, width: 2, height: 1 },
    });
    const image = sharp(png);
    const uncovered = await image
      .clone()
      .extract({ left: 18, top: 18, width: 1, height: 1 })
      .raw()
      .toBuffer();
    const covered = await image
      .clone()
      .extract({ left: 54, top: 18, width: 1, height: 1 })
      .raw()
      .toBuffer();
    expect(uncovered[0]).toBeGreaterThan(200);
    expect([...covered.subarray(0, 3)]).toEqual([11, 17, 28]);
  });

  it('uses the same player-safe map in the preview and the Discord publication', async () => {
    const publisher = vi
      .spyOn(DiscordBattleMapPublisher.prototype, 'publish')
      .mockResolvedValue('72');
    try {
      const encounter = await api.gm({
        method: 'POST',
        url: '/api/gm/encounters',
        payload: {
          name: 'Sala Zero encounter',
          state: {
            round: 1,
            turn: 0,
            log: [],
            combatants: [
              {
                id: 'current',
                kind: 'pc',
                name: 'Rook',
                refId: null,
                initiative: 10,
                initBonus: 0,
                hp: { current: 10, max: 10 },
                sp: { current: 0, max: 0 },
                rp: { current: 0, max: 0 },
                conditions: [],
                defeated: false,
              },
            ],
          },
        },
      });
      expect(encounter.statusCode).toBe(201);
      const initial = (
        await api.gm({ method: 'POST', url: base, payload: { name: 'Sala Zero' } })
      ).json();
      const url = `${base}/${initial.id}`;
      const state = {
        ...drawn,
        encounterId: encounter.json().id as number,
        tokens: [
          { ...token, combatantId: 'current' },
          {
            monsterId: 52,
            id: 'muda',
            name: 'A Muda Inacabada',
            hidden: true,
            size: 2,
            x: 5,
            y: 4,
            color: '#975748',
          },
          {
            monsterId: 53,
            id: 'larva-1',
            name: 'Fragment 1',
            size: 2,
            x: 6,
            y: 1,
            color: '#975748',
          },
          {
            monsterId: 53,
            id: 'larva-2',
            name: 'Fragment 2',
            size: 1,
            x: 3,
            y: 1,
            color: '#975748',
          },
        ],
        fog: [7 + drawn.columns * 2],
        marks: [{ kind: 'label', text: 'Emitter', color: '#e4bb77', at: [7.5, 2.5] }],
      };
      const preview = await api.gm({ method: 'POST', url: `${url}/preview`, payload: state });
      expect(preview.statusCode).toBe(200);
      expect(preview.headers['content-type']).toContain('image/png');
      expect(
        (await api.player({ method: 'POST', url: `${url}/preview`, payload: state })).statusCode,
      ).toBe(401);
      expect(publisher).not.toHaveBeenCalled();
      const saved = await api.gm({ method: 'PUT', url, payload: { version: 1, state } });
      expect(saved.json().state.tokens).toHaveLength(4);
      await container.resolve('battleMaps').bind(initial.id, '123');
      expect(
        (await api.gm({ method: 'POST', url: `${url}/publish`, payload: { version: 2 } }))
          .statusCode,
      ).toBe(200);
      const [published, , combat] = publisher.mock.calls[0];
      expect(published.state.tokens.map((item) => item.name)).toEqual(['Rook & Co.', 'Fragment 2']);
      expect(combat?.activeId).toBe('current');
      expect(preview.rawPayload.equals(await battleMapImage(published.state, combat))).toBe(true);
    } finally {
      publisher.mockRestore();
    }
  });

  it('shares only the player PNG and closes an old link when sharing is disabled', async () => {
    const map = (await api.gm({ method: 'POST', url: base, payload: { name: 'Live map' } })).json();
    const gmUrl = `${base}/${map.id}`;
    const key = crypto.randomUUID();
    const url = `/api/battle-maps/shared/${key}`;
    expect((await api.player({ method: 'GET', url })).statusCode).toBe(404);
    const state = {
      ...drawn,
      shareKey: key,
      tokens: [
        ...drawn.tokens,
        {
          id: 'npc-on-map',
          combatantId: 'npc-a',
          name: 'Hidden NPC',
          color: '#835338',
          x: 6,
          y: 6,
          hidden: true,
        },
      ],
    };
    expect(
      (await api.gm({ method: 'PUT', url: gmUrl, payload: { version: 1, state } })).statusCode,
    ).toBe(200);
    const player = await api.player({ method: 'GET', url });
    const preview = await api.gm({ method: 'POST', url: `${gmUrl}/preview`, payload: state });
    expect(player.statusCode).toBe(200);
    expect(player.headers['cache-control']).toContain('no-store');
    expect(player.rawPayload.equals(preview.rawPayload)).toBe(true);
    const revision = player.headers['x-map-revision'];
    expect((await api.player({ method: 'GET', url: `${url}?after=${revision}` })).statusCode).toBe(
      204,
    );
    const moved = { ...state, tokens: [{ ...token, x: 8 }, state.tokens[1]] };
    const saved = await api.gm({
      method: 'PUT',
      url: gmUrl,
      payload: { version: 2, state: moved },
    });
    expect(saved.json().publishedVersion).toBeNull();
    const update = await api.player({ method: 'GET', url: `${url}?after=${revision}` });
    expect(update.statusCode).toBe(200);
    expect(update.rawPayload.equals(player.rawPayload)).toBe(false);
    await api.gm({
      method: 'PUT',
      url: gmUrl,
      payload: { version: 3, state: { ...moved, shareKey: undefined } },
    });
    expect((await api.player({ method: 'GET', url })).statusCode).toBe(404);
  });
});
