import { z } from 'zod';

import { terrainArt, terrainLimit, type TerrainKind, type TerrainPiece } from './terrain.js';

const dimension = z.number().int().min(8).max(36);
const color = z.string().regex(/^#[\da-f]{6}$/i);
const point = z.tuple([z.number().min(0).max(36), z.number().min(0).max(36)]);
const tokenSize = z.number().int().min(1).max(6);
const terrain = z
  .array(
    z.object({
      id: z.string().regex(/^[\w-]{1,64}$/),
      kind: z.enum(Object.keys(terrainArt) as [TerrainKind, ...TerrainKind[]]),
      x: z.number().int().min(0).max(35),
      y: z.number().int().min(0).max(35),
      width: z.number().int().min(1).max(36),
      height: z.number().int().min(1).max(36),
      turn: z.number().int().min(0).max(3),
    }),
  )
  .max(terrainLimit)
  .optional();
const generation = z
  .object({
    version: z.number().int().positive(),
    preset: z.string().regex(/^[a-z-]{1,40}$/),
    seed: z.number().int().min(0).max(4294967295),
    density: z.number().int().min(0).max(100),
    routeWidth: z.number().int().min(1).max(6),
    openSpace: z.number().int().min(0).max(70),
    water: z.number().int().min(0).max(100),
    features: z
      .object({
        dens: z.number().int().min(0).max(12),
        wells: z.number().int().min(0).max(12),
        cliffs: z.number().int().min(0).max(12),
        ruins: z.number().int().min(0).max(12),
        houseDensity: z.number().int().min(0).max(100),
      })
      .optional(),
    landform: z.enum(['varied', 'open', 'rugged']).optional(),
    decor: z
      .array(z.enum(Object.keys(terrainArt) as [TerrainKind, ...TerrainKind[]]))
      .max(24)
      .refine(
        (items) => new Set(items).size === items.length,
        'Decor must contain unique elements.',
      )
      .optional(),
    condition: z.enum(['intact', 'worn', 'ruined']).optional(),
    columns: dimension,
    rows: dimension,
  })
  .optional();

function terrainFits({
  columns,
  rows,
  terrain: pieces = [],
}: {
  columns: number;
  rows: number;
  terrain?: TerrainPiece[];
}) {
  return (
    new Set(pieces.map(({ id }) => id)).size === pieces.length &&
    pieces.every(({ x, y, width, height }) => x + width <= columns && y + height <= rows)
  );
}
const mark = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('label'), color, at: point, text: z.string().trim().min(1).max(40) }),
  z.object({
    kind: z.enum(['wall', 'door', 'area', 'line', 'burst', 'cone']),
    color,
    from: point,
    to: point,
  }),
]);
export const battleMapState = z
  .object({
    columns: dimension,
    rows: dimension,
    strokes: z.array(z.object({ color, points: point.array().min(1).max(250) })).max(120),
    tokens: z
      .array(
        z.object({
          playerId: z.number().int().positive().optional(),
          monsterId: z.number().int().positive().optional(),
          id: z
            .string()
            .regex(/^[\w-]{1,64}$/)
            .optional(),
          name: z.string().trim().min(1).max(80),
          color,
          x: z.number().int().min(0),
          y: z.number().int().min(0),
          size: tokenSize.optional(),
          hidden: z.boolean().optional(),
          combatantId: z.string().min(1).max(100).optional(),
        }),
      )
      .max(40),
    fog: z.array(z.number().int().min(0).max(1295)).max(1296).optional(),
    marks: z.array(mark).max(120).optional(),
    terrain,
    generation,
    encounterId: z.number().int().positive().optional(),
    shareKey: z.string().uuid().optional(),
    background: z
      .object({
        jpeg: z
          .string()
          .max(227000)
          .regex(/^[A-Za-z0-9+/]+={0,2}$/),
        x: z.number().min(-72).max(72),
        y: z.number().min(-72).max(72),
        width: z.number().min(1).max(108),
        height: z.number().min(1).max(108),
      })
      .optional(),
  })
  .refine(
    (s) =>
      terrainFits(s) &&
      s.tokens.every(
        ({ x, y, size = 1, playerId, monsterId, id }) =>
          x + size <= s.columns &&
          y + size <= s.rows &&
          (playerId !== undefined ? monsterId === undefined && id === undefined : Boolean(id)),
      ) &&
      new Set(s.tokens.map((token) => token.id ?? `player-${token.playerId}`)).size ===
        s.tokens.length &&
      (s.fog ?? []).every((index) => index < s.columns * s.rows) &&
      new Set(s.fog ?? []).size === (s.fog ?? []).length &&
      (s.marks ?? []).every((item) =>
        (item.kind === 'label' ? [item.at] : [item.from, item.to]).every(
          ([x, y]) => x <= s.columns && y <= s.rows,
        ),
      ) &&
      s.strokes.every(({ points }) => points.every(([x, y]) => x <= s.columns && y <= s.rows)) &&
      s.strokes.reduce((total, stroke) => total + stroke.points.length, 0) <= 6000,
    'Map elements must fit the grid, have unique identifiers and use at most 6,000 drawing points.',
  );
export type BattleMapState = z.infer<typeof battleMapState>;
export type BattleMapToken = BattleMapState['tokens'][number];
export interface BattleMapCombat {
  version: number;
  activeId?: string;
  defeatedIds: string[];
}

/** Remove private tokens before either the image or the Discord legend is built. */
export function playerBattleMap(state: BattleMapState): BattleMapState {
  const fog = new Set(state.fog ?? []);
  const tokens = state.tokens.filter(({ hidden, x, y, size = 1 }) => {
    if (hidden) return false;
    for (let dy = 0; dy < size; dy += 1)
      for (let dx = 0; dx < size; dx += 1)
        if (fog.has((y + dy) * state.columns + x + dx)) return false;
    return true;
  });
  return { ...state, tokens };
}

export const createBattleMapInput = z
  .object({
    name: z.string().trim().min(1).max(100),
    columns: dimension.default(24),
    rows: dimension.default(18),
    terrain,
    generation,
    state: battleMapState.optional(),
  })
  .refine(
    (input) => input.state || terrainFits(input),
    'Terrain pieces must fit the grid and have unique identifiers.',
  );
export const battleMapVersion = z.object({ version: z.number().int().positive() });
export const saveBattleMapInput = battleMapVersion.extend({ state: battleMapState });

export interface BattleMap {
  id: number;
  name: string;
  state: BattleMapState;
  version: number;
  channelId: string | null;
  messageId: string | null;
  publishedVersion: number | null;
}

export interface BattleMapsRepository {
  list(): Promise<Omit<BattleMap, 'state'>[]>;
  get(id: number): Promise<BattleMap | undefined>;
  getShared(key: string): Promise<BattleMap | undefined>;
  create(name: string, state: BattleMapState): Promise<BattleMap>;
  save(id: number, version: number, state: BattleMapState): Promise<BattleMap | undefined>;
  bind(id: number, channelId: string): Promise<BattleMap>;
  markPublished(id: number, version: number, messageId: string): Promise<BattleMap>;
}

export interface BattleMapPublisher {
  publish(map: BattleMap, channelId: string, combat?: BattleMapCombat): Promise<string>;
}

export class BattleMapError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
  ) {
    super(message);
  }
}

export class BattleMaps {
  private readonly publishing = new Set<number>();

  constructor(
    private readonly repo: BattleMapsRepository,
    private readonly publisher: BattleMapPublisher,
    private readonly readCombat: (id: number) => Promise<BattleMapCombat | undefined>,
  ) {}

  list() {
    return this.repo.list();
  }

  async get(id: number) {
    const map = await this.repo.get(id);
    if (!map) throw new BattleMapError(404, 'Battle map not found.');
    return map;
  }

  create({ name, state, ...layout }: z.infer<typeof createBattleMapInput>) {
    return this.repo.create(
      name,
      state ? { ...state, shareKey: undefined } : { ...layout, strokes: [], tokens: [] },
    );
  }

  async save(id: number, { version, state }: z.infer<typeof saveBattleMapInput>) {
    const saved = await this.repo.save(id, version, state);
    if (saved) return saved;
    await this.get(id);
    throw new BattleMapError(409, 'The map changed on another device. Reload it before saving.');
  }

  async bind(id: number, channelId: string) {
    const map = await this.get(id);
    if (map.channelId === channelId) return map;
    if (map.channelId)
      throw new BattleMapError(409, 'This map is already linked to another Discord channel.');
    return this.repo.bind(id, channelId);
  }

  async playerView(state: BattleMapState) {
    return {
      state: playerBattleMap(state),
      combat: state.encounterId ? await this.readCombat(state.encounterId) : undefined,
    };
  }

  async sharedView(key: string) {
    const map = await this.repo.getShared(key);
    if (!map) throw new BattleMapError(404, 'This battle map is not being shared.');
    const view = await this.playerView(map.state);
    return { ...view, revision: `${map.version}-${view.combat?.version ?? 0}` };
  }

  async publish(id: number, version: number) {
    if (this.publishing.has(id)) throw new BattleMapError(409, 'A send is already in progress.');
    this.publishing.add(id);
    try {
      const map = await this.get(id);
      if (!map.channelId) throw new BattleMapError(422, 'Link a Discord channel first.');
      if (map.version !== version)
        throw new BattleMapError(409, 'The saved map changed. Reload it before sending.');
      const view = await this.playerView(map.state);
      const messageId = await this.publisher.publish(
        { ...map, state: view.state },
        map.channelId,
        view.combat,
      );
      return await this.repo.markPublished(id, map.version, messageId);
    } finally {
      this.publishing.delete(id);
    }
  }
}
