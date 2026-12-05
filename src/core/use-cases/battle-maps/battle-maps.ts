import { z } from 'zod';

const dimension = z.number().int().min(8).max(36);
const color = z.string().regex(/^#[\da-f]{6}$/i);
const point = z.tuple([z.number().min(0).max(36), z.number().min(0).max(36)]);
export const battleMapState = z
  .object({
    columns: dimension,
    rows: dimension,
    strokes: z.array(z.object({ color, points: point.array().min(1).max(250) })).max(120),
    tokens: z
      .array(
        z.object({
          playerId: z.number().int().positive(),
          name: z.string().trim().min(1).max(80),
          color,
          x: z.number().int().min(0),
          y: z.number().int().min(0),
        }),
      )
      .max(40),
  })
  .refine(
    (s) =>
      s.tokens.every(({ x, y }) => x < s.columns && y < s.rows) &&
      new Set(s.tokens.map((token) => token.playerId)).size === s.tokens.length &&
      s.strokes.every(({ points }) => points.every(([x, y]) => x <= s.columns && y <= s.rows)) &&
      s.strokes.reduce((total, stroke) => total + stroke.points.length, 0) <= 6000,
    'Map marks must fit the grid, have unique tokens and use at most 6,000 drawing points.',
  );
export type BattleMapState = z.infer<typeof battleMapState>;

export const createBattleMapInput = z.object({
  name: z.string().trim().min(1).max(100),
  columns: dimension.default(24),
  rows: dimension.default(18),
});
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
  create(name: string, state: BattleMapState): Promise<BattleMap>;
  save(id: number, version: number, state: BattleMapState): Promise<BattleMap | undefined>;
  bind(id: number, channelId: string): Promise<BattleMap>;
  markPublished(id: number, version: number, messageId: string): Promise<BattleMap>;
}

export interface BattleMapPublisher {
  publish(map: BattleMap, channelId: string): Promise<string>;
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
  ) {}

  list() {
    return this.repo.list();
  }

  async get(id: number) {
    const map = await this.repo.get(id);
    if (!map) throw new BattleMapError(404, 'Battle map not found.');
    return map;
  }

  create({ name, columns, rows }: z.infer<typeof createBattleMapInput>) {
    return this.repo.create(name, { columns, rows, strokes: [], tokens: [] });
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

  async publish(id: number, version: number) {
    if (this.publishing.has(id)) throw new BattleMapError(409, 'A send is already in progress.');
    this.publishing.add(id);
    try {
      const map = await this.get(id);
      if (!map.channelId) throw new BattleMapError(422, 'Link a Discord channel first.');
      if (map.version !== version)
        throw new BattleMapError(409, 'The saved map changed. Reload it before sending.');
      const messageId = await this.publisher.publish(map, map.channelId);
      return await this.repo.markPublished(id, map.version, messageId);
    } finally {
      this.publishing.delete(id);
    }
  }
}
