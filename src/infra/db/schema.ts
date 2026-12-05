import { sql } from 'drizzle-orm';
import { sqliteTable, integer, text, primaryKey, real } from 'drizzle-orm/sqlite-core';

export const players = sqliteTable('players', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  level: integer('level').notNull().default(1),
  background: text('background'),
  imageUrl: text('image_url'),
  imageAlt: text('image_alt'),
  imageMime: text('image_mime'),
  imageSize: integer('image_size'),
  sheetUrl: text('sheet_url'),
  sheetMime: text('sheet_mime'),
  sheetSize: integer('sheet_size'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

export const questStatus = ['active', 'completed', 'failed'] as const;
export type QuestStatus = (typeof questStatus)[number];

export const quests = sqliteTable('quests', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  status: text('status', { enum: questStatus }).notNull().default('active'),
  description: text('description'),
  reward: text('reward'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

export const npcs = sqliteTable('npcs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  role: text('role'), // merchant, quest giver, enemy, etc.
  imageUrl: text('image_url'), // URL pública (ex.: /files/<nome>.png)
  imageAlt: text('image_alt'), // alt text
  imageMime: text('image_mime'), // opcional
  imageSize: integer('image_size'), // bytes (opcional)
  sheetUrl: text('sheet_url'),
  sheetMime: text('sheet_mime'),
  sheetSize: integer('sheet_size'),
  description: text('description'),
  location: text('location'), // cidade/local atual
  /** Race as the generators name it (e.g. "Motaviano"); picks the portrait profile. Runtime column. */
  race: text('race'),
  /** GM-only secret; never sent to players (see visibility-filter). Runtime column. */
  gmSecret: text('gm_secret'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

// Sessions (resumo de cada sessão)
export const sessions = sqliteTable('sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  date: text('date').notNull(), // ISO string ou "in-game"
  summary: text('summary'),
  imageUrl: text('image_url'),
  imageAlt: text('image_alt'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

// Lore (enciclopédia do mundo)
export const loreCategories = ['history', 'culture', 'tech', 'biology', 'myth'] as const;
export type LoreCategory = (typeof loreCategories)[number];

export const lores = sqliteTable('lores', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  category: text('category', { enum: loreCategories }),
  content: text('content'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch('now'))`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

// Cidades
export const cities = sqliteTable('cities', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  region: text('region'),
  description: text('description'),
  coordinates: text('coordinates'),
  discovered: integer('discovered', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch('now'))`),
  worldId: integer('world_id').references(() => worlds.id, { onDelete: 'set null' }),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
  imageUrl: text('image_url'),
  imageAlt: text('image_alt'),
  imageMime: text('image_mime'),
  imageSize: integer('image_size'),
});

// Imagens das cidades (múltiplas por cidade)
export const cityImages = sqliteTable('city_images', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  cityId: integer('city_id')
    .notNull()
    .references(() => cities.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  alt: text('alt'),
  mime: text('mime').notNull(),
  size: integer('size').notNull(),
  position: integer('position').notNull().default(0),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

// Bestiário (monstros/inimigos)
export const bestiary = sqliteTable('bestiary', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  type: text('type'),
  habitat: text('habitat'),
  imageUrl: text('image_url'),
  imageAlt: text('image_alt'),
  imageMime: text('image_mime'),
  imageSize: integer('image_size'),
  weaknesses: text('weaknesses'),
  description: text('description'),
  discovered: integer('discovered', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

// Mapa Interativo (pontos marcados)
export const mapMarkerTypes = ['city', 'dungeon', 'npc', 'poi'] as const;
export type MapMarkerType = (typeof mapMarkerTypes)[number];

export const mapMarkers = sqliteTable('map_markers', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  type: text('type', { enum: mapMarkerTypes }),
  coordinates: text('coordinates'), // "x,y" / "lat,lng" / "tileX,tileY"
  description: text('description'),
  discovered: integer('discovered', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

// Linha do Tempo
export const timelineEvents = sqliteTable('timeline_events', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  date: text('date').notNull(), // data in-game ou real
  description: text('description'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

export const worlds = sqliteTable('worlds', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description'),
  // imagem do mapa
  imageUrl: text('image_url'),
  imageAlt: text('image_alt'),
  imageMime: text('image_mime'),
  imageSize: integer('image_size'),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch('now'))`),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch('now'))`),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
});

export const playerQuests = sqliteTable(
  'player_quests',
  {
    playerId: integer('player_id')
      .notNull()
      .references(() => players.id, { onDelete: 'cascade' }),
    questId: integer('quest_id')
      .notNull()
      .references(() => quests.id, { onDelete: 'cascade' }),
    status: text('status', { enum: ['assigned', 'completed', 'failed'] })
      .notNull()
      .default('assigned'),
    assignedAt: integer('assigned_at', { mode: 'timestamp' })
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
    completedAt: integer('completed_at', { mode: 'timestamp' }),
  },
  (t) => ({ pk: primaryKey({ columns: [t.playerId, t.questId] }) }),
);

export const questCities = sqliteTable(
  'quest_cities',
  {
    questId: integer('quest_id')
      .notNull()
      .references(() => quests.id, { onDelete: 'cascade' }),
    cityId: integer('city_id')
      .notNull()
      .references(() => cities.id, { onDelete: 'cascade' }),
  },
  (t) => ({ pk: primaryKey({ columns: [t.questId, t.cityId] }) }),
);

// Wiki (compêndio consultável por jogadores, editável pelo GM)
export const wikiPages = sqliteTable('wiki_pages', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  category: text('category'), // label livre — ex: "Técnicas", "Mundos", "Regras"
  content: text('content'), // texto livre, newlines renderizados como pré-wrap
  pinned: integer('pinned', { mode: 'boolean' }).notNull().default(false),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(true),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

// ── GM Area ───────────────────────────────────────────────────────────────────

export const gmNotes = sqliteTable('gm_notes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  content: text('content'),
  tags: text('tags'), // comma-separated
  pinned: integer('pinned', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

export const gmImages = sqliteTable('gm_images', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  filename: text('filename').notNull(),
  url: text('url').notNull(),
  alt: text('alt'),
  mime: text('mime').notNull(),
  size: integer('size').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

export const characterSheetTypes = ['gurps', 'starfinder'] as const;
export type CharacterSheetType = (typeof characterSheetTypes)[number];

export const characterSheets = sqliteTable('character_sheets', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  type: text('type', { enum: characterSheetTypes }).notNull(),
  name: text('name').notNull(),
  data: text('data').notNull().default('{}'), // JSON blob
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

// ── Library ───────────────────────────────────────────────────────────────────

export const libraryDocuments = sqliteTable('library_documents', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  description: text('description'),
  category: text('category'), // rulebook, supplement, reference, other
  filename: text('filename').notNull(),
  originalName: text('original_name').notNull(),
  url: text('url').notNull(),
  mime: text('mime').notNull(),
  size: integer('size').notNull(),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(true),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

// Single-row settings table (always id = 1)
export const librarySettings = sqliteTable('library_settings', {
  id: integer('id').primaryKey(),
  playerKey: text('player_key'),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

export const playerNotes = sqliteTable('player_notes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  playerId: integer('player_id')
    .notNull()
    .references(() => players.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  content: text('content'),
  date: text('date').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

// Dungeons
export const dungeonTypes = [
  'cave',
  'tower',
  'ruin',
  'lair',
  'temple',
  'facility',
  'other',
] as const;
export type DungeonType = (typeof dungeonTypes)[number];

export const dungeons = sqliteTable('dungeons', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  type: text('type', { enum: dungeonTypes }),
  description: text('description'),
  region: text('region'),
  coordinates: text('coordinates'), // "u,v" normalized [0..1]
  discovered: integer('discovered', { mode: 'boolean' }).notNull().default(false),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(false),
  cityId: integer('city_id').references(() => cities.id, { onDelete: 'set null' }),
  worldId: integer('world_id').references(() => worlds.id, { onDelete: 'set null' }),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

export const dungeonImages = sqliteTable('dungeon_images', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  dungeonId: integer('dungeon_id')
    .notNull()
    .references(() => dungeons.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  alt: text('alt'),
  mime: text('mime').notNull(),
  size: integer('size').notNull(),
  position: integer('position').notNull().default(0),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

// Tags
export const tags = sqliteTable('tags', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
  color: text('color').notNull().default('#1677ff'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

export const entityTagTypes = [
  'beast',
  'npc',
  'city',
  'dungeon',
  'world',
  'player',
  'lore',
  'quest',
] as const;
export type EntityTagType = (typeof entityTagTypes)[number];

export const entityTags = sqliteTable(
  'entity_tags',
  {
    tagId: integer('tag_id')
      .notNull()
      .references(() => tags.id, { onDelete: 'cascade' }),
    entityType: text('entity_type', { enum: entityTagTypes }).notNull(),
    entityId: integer('entity_id').notNull(),
  },
  (t) => ({ pk: primaryKey({ columns: [t.tagId, t.entityType, t.entityId] }) }),
);

export const loreCities = sqliteTable(
  'lore_cities',
  {
    loreId: integer('lore_id')
      .notNull()
      .references(() => lores.id, { onDelete: 'cascade' }),
    cityId: integer('city_id')
      .notNull()
      .references(() => cities.id, { onDelete: 'cascade' }),
  },
  (t) => ({ pk: primaryKey({ columns: [t.loreId, t.cityId] }) }),
);

/**
 * Focal point of an uploaded image (percentages, 0–100), keyed by its storage key, so
 * every entity with images shares one table. Covers use it as CSS object-position.
 * Created at boot with CREATE TABLE IF NOT EXISTS (see db/index.ts), since production
 * does not run migrations.
 */
export const imageFocus = sqliteTable('image_focus', {
  key: text('key').primaryKey(),
  x: real('x').notNull(),
  y: real('y').notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/** Combat tracker: one row per encounter; the live state is a JSON blob saved by the GM client. */
export const encounterStatuses = ['active', 'ended'] as const;
export const battleMaps = sqliteTable('battle_maps', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  state: text('state', { mode: 'json' }).notNull(),
  version: integer('version').notNull().default(1),
  channelId: text('channel_id'),
  messageId: text('message_id'),
  publishedVersion: integer('published_version'),
});

export const encounters = sqliteTable('encounters', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  sessionId: integer('session_id').references(() => sessions.id, { onDelete: 'set null' }),
  status: text('status', { enum: encounterStatuses }).notNull().default('active'),
  state: text('state').notNull().default('{}'), // JSON EncounterState
  /** Optimistic concurrency: every save must send the version it started from. */
  version: integer('version').notNull().default(1),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/** GM-only combat stat blocks of a bestiary entry (one per life stage), as JSON. */
export const monsterStatBlocks = sqliteTable('monster_stat_blocks', {
  monsterId: integer('monster_id')
    .primaryKey()
    .references(() => bestiary.id, { onDelete: 'cascade' }),
  blocks: text('blocks').notNull().default('[]'),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/** GM's loose notes for a session, turned into the session summary (GM only). */
export const sessionDiaries = sqliteTable('session_diaries', {
  sessionId: integer('session_id')
    .primaryKey()
    .references(() => sessions.id, { onDelete: 'cascade' }),
  notes: text('notes').notNull().default(''),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/** XP and credits awarded to a player, usually per session (visible to players; GM edits). */
export const playerProgress = sqliteTable('player_progress', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  playerId: integer('player_id')
    .notNull()
    .references(() => players.id, { onDelete: 'cascade' }),
  sessionId: integer('session_id').references(() => sessions.id, { onDelete: 'set null' }),
  xp: integer('xp').notNull().default(0),
  credits: integer('credits').notNull().default(0),
  note: text('note'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/**
 * Item catalogue (Starfinder gear, Algol goods, homebrew). One row per item; the API splits
 * player fields from GM fields (access, reference price, audit, notes). Players only ever
 * get rows with visibility 'public' and status 'published'. Generators read the GM view.
 */
export const items = sqliteTable('items', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  /** Stable catalogue code (audit id 0001–1014, HB-… for homebrew). */
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  localName: text('local_name'),
  origin: text('origin').notNull().default('homebrew'),
  kind: text('kind').notNull(),
  group: text('grp'),
  category: text('category'),
  level: integer('level').notNull().default(0),
  damage: text('damage'),
  unit: text('unit'),
  region: text('region').notNull().default('motavia'),
  description: text('description'),
  rules: text('rules'),
  sourceUrl: text('source_url'),
  localPrice: integer('local_price'),
  availabilityNote: text('availability_note'),
  // GM only
  refPrice: integer('ref_price'),
  access: text('access').notNull().default('none'),
  channel: text('channel'),
  tags: text('tags').notNull().default('[]'),
  shops: text('shops').notNull().default('[]'),
  loot: text('loot').notNull().default('[]'),
  policies: text('policies'),
  flags: text('flags'),
  gmNotes: text('gm_notes'),
  audit: text('audit'),
  visibility: text('visibility').notNull().default('gm'),
  status: text('status').notNull().default('proposal'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/** Discord user → player character (and the sheet their bot rolls use). Set by the GM. */
export const discordLinks = sqliteTable('discord_links', {
  discordUserId: text('discord_user_id').primaryKey(),
  playerId: integer('player_id')
    .notNull()
    .references(() => players.id, { onDelete: 'cascade' }),
  sheetId: integer('sheet_id').references(() => characterSheets.id, { onDelete: 'set null' }),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/** GM portrait guidance: the 'style' row applies to every portrait, the others are per race. */
export const portraitProfiles = sqliteTable('portrait_profiles', {
  key: text('key').primaryKey(),
  prompt: text('prompt').notNull(),
  /** JSON array of image URLs (`/files/...` or https) sent to the generator as references. */
  references: text('refs').notNull().default('[]'),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
});

/** One portrait generation request (Fotor task) for an NPC. */
export const portraitJobs = sqliteTable('portrait_jobs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  npcId: integer('npc_id')
    .notNull()
    .references(() => npcs.id, { onDelete: 'cascade' }),
  taskId: text('task_id').notNull().unique(),
  profile: text('profile'),
  prompt: text('prompt').notNull(),
  references: text('refs').notNull().default('[]'),
  /** pending | done | failed */
  status: text('status').notNull().default('pending'),
  error: text('error'),
  imageUrl: text('image_url'),
  imageMime: text('image_mime'),
  imageSize: integer('image_size'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('now') * 1000)`),
  finishedAt: integer('finished_at', { mode: 'timestamp_ms' }),
});
