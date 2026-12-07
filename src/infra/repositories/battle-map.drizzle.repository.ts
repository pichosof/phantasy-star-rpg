import { and, desc, eq, isNull, sql } from 'drizzle-orm';

import {
  type BattleMap,
  type BattleMapsRepository,
  type BattleMapState,
  battleMapState,
  BattleMapError,
} from '../../core/use-cases/battle-maps/battle-maps.js';
import { db, schema } from '../db/index.js';

const table = schema.battleMaps;
const metadata = {
  id: table.id,
  name: table.name,
  version: table.version,
  channelId: table.channelId,
  messageId: table.messageId,
  publishedVersion: table.publishedVersion,
};
const hydrate = (row: typeof table.$inferSelect): BattleMap => ({
  ...row,
  state: battleMapState.parse(row.state),
});

export class BattleMapDrizzleRepository implements BattleMapsRepository {
  async list() {
    return db.select(metadata).from(table).orderBy(desc(table.id));
  }

  async get(id: number) {
    const row = db.select().from(table).where(eq(table.id, id)).get();
    return row && hydrate(row);
  }

  async getShared(key: string) {
    const row = db
      .select()
      .from(table)
      .where(eq(sql`json_extract(${table.state}, '$.shareKey')`, key))
      .get();
    return row && hydrate(row);
  }

  async create(name: string, state: BattleMapState) {
    return hydrate(db.insert(table).values({ name, state }).returning().get());
  }

  async save(id: number, version: number, state: BattleMapState) {
    const row = db
      .update(table)
      .set({ state, version: version + 1 })
      .where(and(eq(table.id, id), eq(table.version, version)))
      .returning()
      .get();
    return row && hydrate(row);
  }

  async bind(id: number, channelId: string) {
    const row = db
      .update(table)
      .set({ channelId })
      .where(and(eq(table.id, id), isNull(table.channelId)))
      .returning()
      .get();
    if (row) return hydrate(row);
    const existing = await this.get(id);
    if (existing?.channelId === channelId) return existing;
    throw new BattleMapError(409, 'This map is already linked to another Discord channel.');
  }

  async markPublished(id: number, version: number, messageId: string) {
    return hydrate(
      db
        .update(table)
        .set({ publishedVersion: version, messageId })
        .where(eq(table.id, id))
        .returning()
        .get(),
    );
  }
}
