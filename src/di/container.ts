import { entityEvents } from '../core/events/entity-events';
import { BattleMaps } from '../core/use-cases/battle-maps/battle-maps';
import { CreateMonster } from '../core/use-cases/bestiary/create-monster';
import { DeleteMonster } from '../core/use-cases/bestiary/delete-monster';
import { ListMonsters } from '../core/use-cases/bestiary/list-monsters';
import { SetMonsterDiscovered } from '../core/use-cases/bestiary/set-monster-discovered';
import { ListStatBlocks, SetStatBlocks } from '../core/use-cases/bestiary/stat-blocks';
import { UpdateMonster } from '../core/use-cases/bestiary/update-monster';
import { UpdateMonsterImage } from '../core/use-cases/bestiary/update-monster-image';
import { CreateCharacterSheet } from '../core/use-cases/character-sheets/create-character-sheet';
import { DeleteCharacterSheet } from '../core/use-cases/character-sheets/delete-character-sheet';
import { GetCharacterSheet } from '../core/use-cases/character-sheets/get-character-sheet';
import { ListCharacterSheets } from '../core/use-cases/character-sheets/list-character-sheets';
import { UpdateCharacterSheet } from '../core/use-cases/character-sheets/update-character-sheet';
import { AssignCityToWorld } from '../core/use-cases/cities/assign-city-to-world';
import { CreateCity } from '../core/use-cases/cities/create-city';
import { DeleteCity } from '../core/use-cases/cities/delete-city';
import { ListCities } from '../core/use-cases/cities/list-cities';
import { ListLoresByCityId } from '../core/use-cases/cities/list-lores-by-city-id';
import { ListQuestsByCityId } from '../core/use-cases/cities/list-quests-by-city-id';
import { RemoveCityFromWorld } from '../core/use-cases/cities/remove-city-from-world';
import { SetCityDiscovered } from '../core/use-cases/cities/set-city-discovered';
import { UpdateCity } from '../core/use-cases/cities/update-city';
import { UpdateCityImage } from '../core/use-cases/cities/update-city-image';
import { SetVisibility } from '../core/use-cases/common/set-visibility';
import {
  GetDiscordLink,
  LinkDiscordUser,
  ListDiscordLinks,
  UnlinkDiscordUser,
} from '../core/use-cases/discord-links/discord-links';
import { ApplyEncounterAction } from '../core/use-cases/encounters/encounter-actions';
import { encounterStateSchema } from '../core/use-cases/encounters/encounter-state';
import {
  CreateEncounter,
  DeleteEncounter,
  GetEncounter,
  ListEncounters,
  SaveEncounter,
} from '../core/use-cases/encounters/encounter-use-cases';
import { DeleteGmImage } from '../core/use-cases/gm-images/delete-gm-image';
import { ListGmImages } from '../core/use-cases/gm-images/list-gm-images';
import { UploadGmImage } from '../core/use-cases/gm-images/upload-gm-image';
import { CreateGmNote } from '../core/use-cases/gm-notes/create-gm-note';
import { DeleteGmNote } from '../core/use-cases/gm-notes/delete-gm-note';
import { ListGmNotes } from '../core/use-cases/gm-notes/list-gm-notes';
import { UpdateGmNote } from '../core/use-cases/gm-notes/update-gm-note';
import {
  CreateItem,
  DeleteItem,
  GetItem,
  ImportItems,
  ListItems,
  UpdateItem,
} from '../core/use-cases/items/items';
import type { EntityType } from '../core/use-cases/links/link-text';
import { GetEntityLinks, GetLinkIndex } from '../core/use-cases/links/links';
import { SearchEntities } from '../core/use-cases/links/search';
import { CreateLore } from '../core/use-cases/lore/create-lore';
import { DeleteLore } from '../core/use-cases/lore/delete-lore';
import { LinkLoreToCity } from '../core/use-cases/lore/link-lore-to-city';
import { ListLores } from '../core/use-cases/lore/list-lores';
import { UnlinkLoreFromCity } from '../core/use-cases/lore/unlink-lore-from-city';
import { UpdateLore } from '../core/use-cases/lore/update-lore';
import { CreateMapMarker } from '../core/use-cases/map-marker/create-map-marker';
import { DeleteMapMarker } from '../core/use-cases/map-marker/delete-map-marker';
import { ListMapMarkers } from '../core/use-cases/map-marker/list-map-markers';
import { SetMapMarkerDiscovered } from '../core/use-cases/map-marker/set-map-marker-discovered';
import { CreateNpc } from '../core/use-cases/npc/create-npc';
import { DeleteNpc } from '../core/use-cases/npc/delete-npc';
import { ListNpcs } from '../core/use-cases/npc/list-npcs';
import { UpdateNpc } from '../core/use-cases/npc/update-npc';
import { UpdateNpcImage } from '../core/use-cases/npc/update-npc-image';
import { AssignQuestToPlayer } from '../core/use-cases/player/assign-quest-to-player';
import { CreatePlayer } from '../core/use-cases/player/create-player';
import { ListPlayers } from '../core/use-cases/player/list-players';
import { ListQuestsByPlayerId } from '../core/use-cases/player/list-quests-by-player-id';
import { SetPlayerQuestStatus } from '../core/use-cases/player/set-player-quest-status';
import { UpdatePlayer } from '../core/use-cases/player/update-player';
import { UpdatePlayerImage } from '../core/use-cases/player/update-player-image';
import { UpdatePlayerSheet } from '../core/use-cases/player/update-player-sheet';
import {
  ApplyPortrait,
  CheckPortraitJob,
  CompletePortraitJob,
  DeletePortraitJob,
  DeletePortraitProfile,
  DraftNpcPortrait,
  GenerateNpcPortrait,
  ListNpcPortraits,
  ListPortraitProfiles,
  SavePortraitProfile,
} from '../core/use-cases/portraits/portraits';
import {
  GetPlayerProgress,
  GetSessionRewards,
  SetSessionRewards,
} from '../core/use-cases/progress/player-progress';
import { CompleteQuest } from '../core/use-cases/quest/complete-quest';
import { CreateQuest } from '../core/use-cases/quest/create-quest';
import { LinkQuestToCity } from '../core/use-cases/quest/link-quest-to-city';
import { ListQuests } from '../core/use-cases/quest/list-quests';
import { UnlinkQuestFromCity } from '../core/use-cases/quest/unlink-quest-from-city';
import { UpdateQuest } from '../core/use-cases/quest/update-quest';
import { CreateSession } from '../core/use-cases/session/create-session';
import { DeleteSession } from '../core/use-cases/session/delete-session';
import { ListSessions } from '../core/use-cases/session/list-sessions';
import { UpdateSession } from '../core/use-cases/session/update-session';
import {
  GetSessionDiary,
  SaveSessionDiary,
  SummarizeSessionDiary,
} from '../core/use-cases/session-diary/session-diary';
import { CreateTimelineEvent } from '../core/use-cases/timeline/create-timeline-event';
import { DeleteTimelineEvent } from '../core/use-cases/timeline/delete-timeline-event';
import { ListTimelineEvents } from '../core/use-cases/timeline/list-timeline-events';
import { UpdateTimelineEvent } from '../core/use-cases/timeline/update-timeline-event';
import { CreateWikiPage } from '../core/use-cases/wiki/create-wiki-page';
import { DeleteWikiPage } from '../core/use-cases/wiki/delete-wiki-page';
import { ListWikiPages } from '../core/use-cases/wiki/list-wiki-pages';
import { UpdateWikiPage } from '../core/use-cases/wiki/update-wiki-page';
import { CreateWorld } from '../core/use-cases/world/create-world';
import { ListWorlds } from '../core/use-cases/world/list-worlds';
import { UpdateWorld } from '../core/use-cases/world/update-world';
import { UpdateWorldImage } from '../core/use-cases/world/update-world-image';
import { AnthropicDiarySummarizer } from '../infra/ai/anthropic-diary-summarizer';
import { FotorPortraitGenerator } from '../infra/ai/fotor-portrait-generator';
import { DiscordBattleMapPublisher } from '../infra/discord/battle-map-publisher';
import { BattleMapDrizzleRepository } from '../infra/repositories/battle-map.drizzle.repository';
import { CharacterSheetDrizzleRepository } from '../infra/repositories/character-sheet.drizzle.repository';
import { CityDrizzleRepository } from '../infra/repositories/city.drizzle.repository';
import { DiscordLinkDrizzleRepository } from '../infra/repositories/discord-link.drizzle.repository';
import { DungeonDrizzleRepository } from '../infra/repositories/dungeon.drizzle.repository';
import { EncounterDrizzleRepository } from '../infra/repositories/encounter.drizzle.repository';
import { GmImageDrizzleRepository } from '../infra/repositories/gm-image.drizzle.repository';
import { GmNoteDrizzleRepository } from '../infra/repositories/gm-note.drizzle.repository';
import { ItemDrizzleRepository } from '../infra/repositories/item.drizzle.repository';
import { LibraryDocumentRepository } from '../infra/repositories/library-document.drizzle.repository';
import { LinkableDrizzleRepository } from '../infra/repositories/linkable.drizzle.repository';
import { LinksDrizzleRepository } from '../infra/repositories/links.drizzle.repository';
import { LoreDrizzleRepository } from '../infra/repositories/lore.drizzle.repository';
import { MapMarkerDrizzleRepository } from '../infra/repositories/map-marker.drizzle.repository';
import { MonsterDrizzleRepository } from '../infra/repositories/monster.drizzle.repository';
import { NpcDrizzleRepository } from '../infra/repositories/npc.drizzle.repository';
import { PlayerDrizzleRepository } from '../infra/repositories/player.drizzle.repository';
import {
  PortraitJobDrizzleRepository,
  PortraitNpcsDrizzle,
  PortraitProfileDrizzleRepository,
  PortraitStorageFiles,
} from '../infra/repositories/portrait.drizzle.repository';
import { ProgressDrizzleRepository } from '../infra/repositories/progress.drizzle.repository';
import { QuestDrizzleRepository } from '../infra/repositories/quest.drizzle.repository';
import { SessionDiaryDrizzleRepository } from '../infra/repositories/session-diary.drizzle.repository';
import { SessionDrizzleRepository } from '../infra/repositories/session.drizzle.repository';
import { StatBlockDrizzleRepository } from '../infra/repositories/stat-block.drizzle.repository';
import { TagsDrizzleRepository } from '../infra/repositories/tags.drizzle.repository';
import { TimelineDrizzleRepository } from '../infra/repositories/timeline.drizzle.repository';
import { WikiPageDrizzleRepository } from '../infra/repositories/wiki-page.drizzle.repository';
import { WorldDrizzleRepository } from '../infra/repositories/world.drizzle.repository';

/** Visibility toggles of these types announce reveals (Discord bot). */
const reveal = (type: EntityType) => ({ type, events: entityEvents });

// ----- Tipos do container
export type Registry = {
  // Player
  playerRepo: PlayerDrizzleRepository;
  createPlayer: CreatePlayer;
  listPlayers: ListPlayers;
  updatePlayer: UpdatePlayer;
  updatePlayerImage: UpdatePlayerImage;
  updatePlayerSheet: UpdatePlayerSheet;
  setPlayerVisibility: SetVisibility;

  // Quest
  questRepo: QuestDrizzleRepository;
  createQuest: CreateQuest;
  listQuests: ListQuests;
  completeQuest: CompleteQuest;
  updateQuest: UpdateQuest;

  // NPC
  npcRepo: NpcDrizzleRepository;
  createNpc: CreateNpc;
  listNpcs: ListNpcs;
  deleteNpc: DeleteNpc;
  updateNpcImage: UpdateNpcImage;
  updateNpc: UpdateNpc;
  setNpcVisibility: SetVisibility;

  // Sessions
  sessionRepo: SessionDrizzleRepository;
  createSession: CreateSession;
  listSessions: ListSessions;
  deleteSession: DeleteSession;
  updateSession: UpdateSession;
  setSessionVisibility: SetVisibility;

  // Lore
  loreRepo: LoreDrizzleRepository;
  createLore: CreateLore;
  listLores: ListLores;
  deleteLore: DeleteLore;
  updateLore: UpdateLore;
  setLoreVisibility: SetVisibility;

  // Cities
  cityRepo: CityDrizzleRepository;
  createCity: CreateCity;
  listCities: ListCities;
  setCityDiscovered: SetCityDiscovered;
  deleteCity: DeleteCity;
  updateCity: UpdateCity;
  updateCityImage: UpdateCityImage;
  setCityVisibility: SetVisibility;

  // Bestiary
  monsterRepo: MonsterDrizzleRepository;
  createMonster: CreateMonster;
  listMonsters: ListMonsters;
  setMonsterDiscovered: SetMonsterDiscovered;
  updateMonster: UpdateMonster;
  updateMonsterImage: UpdateMonsterImage;
  deleteMonster: DeleteMonster;
  setMonsterVisibility: SetVisibility;

  // Map Markers
  mapMarkerRepo: MapMarkerDrizzleRepository;
  createMapMarker: CreateMapMarker;
  listMapMarkers: ListMapMarkers;
  setMapMarkerDiscovered: SetMapMarkerDiscovered;
  deleteMapMarker: DeleteMapMarker;
  setMapMarkerVisibility: SetVisibility;

  // Wiki
  wikiRepo: WikiPageDrizzleRepository;
  createWikiPage: CreateWikiPage;
  listWikiPages: ListWikiPages;
  updateWikiPage: UpdateWikiPage;
  deleteWikiPage: DeleteWikiPage;
  setWikiPageVisibility: SetVisibility;

  // Timeline
  timelineRepo: TimelineDrizzleRepository;
  createTimelineEvent: CreateTimelineEvent;
  listTimelineEvents: ListTimelineEvents;
  deleteTimelineEvent: DeleteTimelineEvent;
  updateTimelineEvent: UpdateTimelineEvent;
  setTimelineVisibility: SetVisibility;

  // Worlds
  worldRepo: WorldDrizzleRepository;
  createWorld: CreateWorld;
  listWorlds: ListWorlds;
  updateWorldImage: UpdateWorldImage;
  updateWorld: UpdateWorld;
  setWorldVisibility: SetVisibility;

  // GM Notes
  battleMaps: BattleMaps;
  encounterRepo: EncounterDrizzleRepository;
  createEncounter: CreateEncounter;
  listEncounters: ListEncounters;
  getEncounter: GetEncounter;
  saveEncounter: SaveEncounter;
  deleteEncounter: DeleteEncounter;
  applyEncounterAction: ApplyEncounterAction;
  gmNoteRepo: GmNoteDrizzleRepository;
  linkableRepo: LinkableDrizzleRepository;
  progressRepo: ProgressDrizzleRepository;
  getPlayerProgress: GetPlayerProgress;
  getSessionRewards: GetSessionRewards;
  setSessionRewards: SetSessionRewards;
  getLinkIndex: GetLinkIndex;
  getEntityLinks: GetEntityLinks;
  searchEntities: SearchEntities;
  sessionDiaryRepo: SessionDiaryDrizzleRepository;
  getSessionDiary: GetSessionDiary;
  saveSessionDiary: SaveSessionDiary;
  summarizeSessionDiary: SummarizeSessionDiary;
  statBlockRepo: StatBlockDrizzleRepository;
  itemRepo: ItemDrizzleRepository;
  listItems: ListItems;
  getItem: GetItem;
  createItem: CreateItem;
  updateItem: UpdateItem;
  deleteItem: DeleteItem;
  importItems: ImportItems;
  listStatBlocks: ListStatBlocks;
  setStatBlocks: SetStatBlocks;
  createGmNote: CreateGmNote;
  listGmNotes: ListGmNotes;
  updateGmNote: UpdateGmNote;
  deleteGmNote: DeleteGmNote;

  // GM Images
  gmImageRepo: GmImageDrizzleRepository;
  uploadGmImage: UploadGmImage;
  listGmImages: ListGmImages;
  deleteGmImage: DeleteGmImage;

  // Library
  libraryDocumentRepo: LibraryDocumentRepository;

  // Character Sheets
  sheetRepo: CharacterSheetDrizzleRepository;
  createCharacterSheet: CreateCharacterSheet;
  listCharacterSheets: ListCharacterSheets;
  getCharacterSheet: GetCharacterSheet;
  updateCharacterSheet: UpdateCharacterSheet;
  deleteCharacterSheet: DeleteCharacterSheet;

  // Dungeons
  dungeonRepo: DungeonDrizzleRepository;

  // Tags
  tagsRepo: TagsDrizzleRepository;

  // Links Pivots
  linksRepo: LinksDrizzleRepository;
  assignCityToWorld: AssignCityToWorld;
  removeCityFromWorld: RemoveCityFromWorld;
  assignQuestToPlayer: AssignQuestToPlayer;
  setPlayerQuestStatus: SetPlayerQuestStatus;
  linkQuestToCity: LinkQuestToCity;
  unlinkQuestFromCity: UnlinkQuestFromCity;
  linkLoreToCity: LinkLoreToCity;
  unlinkLoreFromCity: UnlinkLoreFromCity;

  // List Pivots
  listLoresByCityId: ListLoresByCityId;
  listQuestsByCityId: ListQuestsByCityId;
  listQuestsByPlayerId: ListQuestsByPlayerId;

  // Discord links
  discordLinkRepo: DiscordLinkDrizzleRepository;
  linkDiscordUser: LinkDiscordUser;
  getDiscordLink: GetDiscordLink;
  listDiscordLinks: ListDiscordLinks;
  unlinkDiscordUser: UnlinkDiscordUser;

  portraitProfileRepo: PortraitProfileDrizzleRepository;
  portraitJobRepo: PortraitJobDrizzleRepository;
  portraitNpcs: PortraitNpcsDrizzle;
  portraitFiles: PortraitStorageFiles;
  portraitGenerator: FotorPortraitGenerator;
  listPortraitProfiles: ListPortraitProfiles;
  savePortraitProfile: SavePortraitProfile;
  deletePortraitProfile: DeletePortraitProfile;
  draftNpcPortrait: DraftNpcPortrait;
  generateNpcPortrait: GenerateNpcPortrait;
  listNpcPortraits: ListNpcPortraits;
  completePortraitJob: CompletePortraitJob;
  checkPortraitJob: CheckPortraitJob;
  applyPortrait: ApplyPortrait;
  deletePortraitJob: DeletePortraitJob;
};

class Container {
  // Guarda singletons tipados por chave
  private singletons: Partial<{ [K in keyof Registry]: Registry[K] }> = {};

  // Fábricas tipadas — sem switch, sem any
  private factories: { [K in keyof Registry]: (c: Container) => Registry[K] } = {
    // Player
    playerRepo: () => new PlayerDrizzleRepository(),
    createPlayer: (c) => new CreatePlayer(c.resolve('playerRepo')),
    listPlayers: (c) => new ListPlayers(c.resolve('playerRepo')),
    updatePlayer: (c) => new UpdatePlayer(c.resolve('playerRepo')),
    updatePlayerImage: (c) => new UpdatePlayerImage(c.resolve('playerRepo')),
    updatePlayerSheet: (c) => new UpdatePlayerSheet(c.resolve('playerRepo')),
    setPlayerVisibility: (c) => new SetVisibility(c.resolve('playerRepo'), reveal('player')),

    // Quest
    questRepo: () => new QuestDrizzleRepository(),
    createQuest: (c) => new CreateQuest(c.resolve('questRepo')),
    listQuests: (c) => new ListQuests(c.resolve('questRepo')),
    completeQuest: (c) => new CompleteQuest(c.resolve('questRepo')),
    updateQuest: (c) => new UpdateQuest(c.resolve('questRepo')),

    // NPC
    npcRepo: () => new NpcDrizzleRepository(),
    createNpc: (c) => new CreateNpc(c.resolve('npcRepo')),
    listNpcs: (c) => new ListNpcs(c.resolve('npcRepo')),
    deleteNpc: (c) => new DeleteNpc(c.resolve('npcRepo')),
    updateNpcImage: (c) => new UpdateNpcImage(c.resolve('npcRepo')),
    updateNpc: (c) => new UpdateNpc(c.resolve('npcRepo')),
    setNpcVisibility: (c) => new SetVisibility(c.resolve('npcRepo'), reveal('npc')),

    // Sessions
    sessionRepo: () => new SessionDrizzleRepository(),
    createSession: (c) => new CreateSession(c.resolve('sessionRepo')),
    listSessions: (c) => new ListSessions(c.resolve('sessionRepo')),
    deleteSession: (c) => new DeleteSession(c.resolve('sessionRepo')),
    updateSession: (c) => new UpdateSession(c.resolve('sessionRepo')),
    setSessionVisibility: (c) => new SetVisibility(c.resolve('sessionRepo'), reveal('session')),

    // Lore
    loreRepo: () => new LoreDrizzleRepository(),
    createLore: (c) => new CreateLore(c.resolve('loreRepo')),
    listLores: (c) => new ListLores(c.resolve('loreRepo')),
    deleteLore: (c) => new DeleteLore(c.resolve('loreRepo')),
    updateLore: (c) => new UpdateLore(c.resolve('loreRepo')),
    setLoreVisibility: (c) => new SetVisibility(c.resolve('loreRepo'), reveal('lore')),

    // Cities
    cityRepo: () => new CityDrizzleRepository(),
    createCity: (c) => new CreateCity(c.resolve('cityRepo')),
    listCities: (c) => new ListCities(c.resolve('cityRepo')),
    setCityDiscovered: (c) => new SetCityDiscovered(c.resolve('cityRepo')),
    deleteCity: (c) => new DeleteCity(c.resolve('cityRepo')),
    updateCity: (c) => new UpdateCity(c.resolve('cityRepo')),
    updateCityImage: (c) => new UpdateCityImage(c.resolve('cityRepo')),
    setCityVisibility: (c) => new SetVisibility(c.resolve('cityRepo'), reveal('city')),

    // Bestiary
    monsterRepo: () => new MonsterDrizzleRepository(),
    createMonster: (c) => new CreateMonster(c.resolve('monsterRepo')),
    listMonsters: (c) => new ListMonsters(c.resolve('monsterRepo')),
    setMonsterDiscovered: (c) => new SetMonsterDiscovered(c.resolve('monsterRepo')),
    updateMonster: (c) => new UpdateMonster(c.resolve('monsterRepo')),
    updateMonsterImage: (c) => new UpdateMonsterImage(c.resolve('monsterRepo')),
    deleteMonster: (c) => new DeleteMonster(c.resolve('monsterRepo')),
    setMonsterVisibility: (c) => new SetVisibility(c.resolve('monsterRepo'), reveal('beast')),

    // Map Markers
    mapMarkerRepo: () => new MapMarkerDrizzleRepository(),
    createMapMarker: (c) => new CreateMapMarker(c.resolve('mapMarkerRepo')),
    listMapMarkers: (c) => new ListMapMarkers(c.resolve('mapMarkerRepo')),
    setMapMarkerDiscovered: (c) => new SetMapMarkerDiscovered(c.resolve('mapMarkerRepo')),
    deleteMapMarker: (c) => new DeleteMapMarker(c.resolve('mapMarkerRepo')),
    setMapMarkerVisibility: (c) => new SetVisibility(c.resolve('mapMarkerRepo')),

    // Wiki
    wikiRepo: () => new WikiPageDrizzleRepository(),
    createWikiPage: (c) => new CreateWikiPage(c.resolve('wikiRepo')),
    listWikiPages: (c) => new ListWikiPages(c.resolve('wikiRepo')),
    updateWikiPage: (c) => new UpdateWikiPage(c.resolve('wikiRepo')),
    deleteWikiPage: (c) => new DeleteWikiPage(c.resolve('wikiRepo')),
    setWikiPageVisibility: (c) => new SetVisibility(c.resolve('wikiRepo'), reveal('wiki')),

    // Timeline
    timelineRepo: () => new TimelineDrizzleRepository(),
    createTimelineEvent: (c) => new CreateTimelineEvent(c.resolve('timelineRepo')),
    listTimelineEvents: (c) => new ListTimelineEvents(c.resolve('timelineRepo')),
    deleteTimelineEvent: (c) => new DeleteTimelineEvent(c.resolve('timelineRepo')),
    updateTimelineEvent: (c) => new UpdateTimelineEvent(c.resolve('timelineRepo')),
    setTimelineVisibility: (c) => new SetVisibility(c.resolve('timelineRepo'), reveal('timeline')),

    // World
    worldRepo: () => new WorldDrizzleRepository(),
    createWorld: (c) => new CreateWorld(c.resolve('worldRepo')),
    listWorlds: (c) => new ListWorlds(c.resolve('worldRepo')),
    updateWorldImage: (c) => new UpdateWorldImage(c.resolve('worldRepo')),
    updateWorld: (c) => new UpdateWorld(c.resolve('worldRepo')),
    setWorldVisibility: (c) => new SetVisibility(c.resolve('worldRepo'), reveal('world')),

    // GM Notes
    battleMaps: (c) =>
      new BattleMaps(
        new BattleMapDrizzleRepository(),
        new DiscordBattleMapPublisher(),
        async (id) => {
          const encounter = await c.resolve('encounterRepo').findById(id);
          if (!encounter) return undefined;
          const state = encounterStateSchema.parse(encounter.props.state);
          return {
            version: encounter.props.version,
            activeId:
              state.round > 0 && encounter.props.status === 'active'
                ? state.combatants[state.turn]?.id
                : undefined,
            defeatedIds: state.combatants
              .filter((combatant) => combatant.defeated)
              .map((combatant) => combatant.id),
          };
        },
      ),
    encounterRepo: () => new EncounterDrizzleRepository(),
    createEncounter: (c) => new CreateEncounter(c.resolve('encounterRepo')),
    listEncounters: (c) => new ListEncounters(c.resolve('encounterRepo')),
    getEncounter: (c) => new GetEncounter(c.resolve('encounterRepo')),
    saveEncounter: (c) => new SaveEncounter(c.resolve('encounterRepo'), entityEvents),
    deleteEncounter: (c) => new DeleteEncounter(c.resolve('encounterRepo')),
    applyEncounterAction: (c) =>
      new ApplyEncounterAction(c.resolve('encounterRepo'), c.resolve('saveEncounter')),
    gmNoteRepo: () => new GmNoteDrizzleRepository(),
    linkableRepo: () => new LinkableDrizzleRepository(),
    progressRepo: () => new ProgressDrizzleRepository(),
    getPlayerProgress: (c) => new GetPlayerProgress(c.resolve('progressRepo')),
    getSessionRewards: (c) => new GetSessionRewards(c.resolve('progressRepo')),
    setSessionRewards: (c) => new SetSessionRewards(c.resolve('progressRepo')),
    getLinkIndex: (c) => new GetLinkIndex(c.resolve('linkableRepo')),
    getEntityLinks: (c) => new GetEntityLinks(c.resolve('linkableRepo')),
    searchEntities: (c) => new SearchEntities(c.resolve('linkableRepo')),
    sessionDiaryRepo: () => new SessionDiaryDrizzleRepository(),
    getSessionDiary: (c) => new GetSessionDiary(c.resolve('sessionDiaryRepo')),
    saveSessionDiary: (c) => new SaveSessionDiary(c.resolve('sessionDiaryRepo')),
    summarizeSessionDiary: (c) =>
      new SummarizeSessionDiary(
        c.resolve('sessionDiaryRepo'),
        new AnthropicDiarySummarizer(),
        async () =>
          (await c.resolve('linkableRepo').listAll(true))
            .filter((e) => e.type !== 'gmNote' && e.type !== 'session' && e.type !== 'item')
            .map((e) => e.name),
      ),
    statBlockRepo: () => new StatBlockDrizzleRepository(),
    itemRepo: () => new ItemDrizzleRepository(),
    listItems: (c) => new ListItems(c.resolve('itemRepo')),
    getItem: (c) => new GetItem(c.resolve('itemRepo')),
    createItem: (c) => new CreateItem(c.resolve('itemRepo')),
    updateItem: (c) => new UpdateItem(c.resolve('itemRepo')),
    deleteItem: (c) => new DeleteItem(c.resolve('itemRepo')),
    importItems: (c) => new ImportItems(c.resolve('itemRepo')),
    listStatBlocks: (c) => new ListStatBlocks(c.resolve('statBlockRepo')),
    setStatBlocks: (c) => new SetStatBlocks(c.resolve('statBlockRepo')),
    createGmNote: (c) => new CreateGmNote(c.resolve('gmNoteRepo')),
    listGmNotes: (c) => new ListGmNotes(c.resolve('gmNoteRepo')),
    updateGmNote: (c) => new UpdateGmNote(c.resolve('gmNoteRepo')),
    deleteGmNote: (c) => new DeleteGmNote(c.resolve('gmNoteRepo')),

    // GM Images
    gmImageRepo: () => new GmImageDrizzleRepository(),
    uploadGmImage: (c) => new UploadGmImage(c.resolve('gmImageRepo')),
    listGmImages: (c) => new ListGmImages(c.resolve('gmImageRepo')),
    deleteGmImage: (c) => new DeleteGmImage(c.resolve('gmImageRepo')),

    // Library
    libraryDocumentRepo: () => new LibraryDocumentRepository(),

    // Character Sheets
    sheetRepo: () => new CharacterSheetDrizzleRepository(),
    createCharacterSheet: (c) => new CreateCharacterSheet(c.resolve('sheetRepo')),
    listCharacterSheets: (c) => new ListCharacterSheets(c.resolve('sheetRepo')),
    getCharacterSheet: (c) => new GetCharacterSheet(c.resolve('sheetRepo')),
    updateCharacterSheet: (c) => new UpdateCharacterSheet(c.resolve('sheetRepo')),
    deleteCharacterSheet: (c) => new DeleteCharacterSheet(c.resolve('sheetRepo')),

    // Dungeons
    dungeonRepo: () => new DungeonDrizzleRepository(),

    // Tags
    tagsRepo: () => new TagsDrizzleRepository(),

    // Links
    linksRepo: () => new LinksDrizzleRepository(),

    assignCityToWorld: (c) => new AssignCityToWorld(c.resolve('cityRepo')),
    removeCityFromWorld: (c) => new RemoveCityFromWorld(c.resolve('cityRepo')),

    assignQuestToPlayer: (c) => new AssignQuestToPlayer(c.resolve('linksRepo')),
    setPlayerQuestStatus: (c) => new SetPlayerQuestStatus(c.resolve('linksRepo')),

    linkQuestToCity: (c) => new LinkQuestToCity(c.resolve('linksRepo')),
    unlinkQuestFromCity: (c) => new UnlinkQuestFromCity(c.resolve('linksRepo')),

    linkLoreToCity: (c) => new LinkLoreToCity(c.resolve('linksRepo')),
    unlinkLoreFromCity: (c) => new UnlinkLoreFromCity(c.resolve('linksRepo')),

    //list
    listLoresByCityId: (c) => new ListLoresByCityId(c.resolve('linksRepo')),
    listQuestsByCityId: (c) => new ListQuestsByCityId(c.resolve('linksRepo')),
    listQuestsByPlayerId: (c) => new ListQuestsByPlayerId(c.resolve('linksRepo')),

    // Discord links
    discordLinkRepo: () => new DiscordLinkDrizzleRepository(),
    linkDiscordUser: (c) => new LinkDiscordUser(c.resolve('discordLinkRepo')),
    getDiscordLink: (c) => new GetDiscordLink(c.resolve('discordLinkRepo')),
    listDiscordLinks: (c) => new ListDiscordLinks(c.resolve('discordLinkRepo')),
    unlinkDiscordUser: (c) => new UnlinkDiscordUser(c.resolve('discordLinkRepo')),

    // NPC portraits (Fotor)
    portraitProfileRepo: () => new PortraitProfileDrizzleRepository(),
    portraitJobRepo: () => new PortraitJobDrizzleRepository(),
    portraitNpcs: () => new PortraitNpcsDrizzle(),
    portraitFiles: () => new PortraitStorageFiles(),
    portraitGenerator: () => new FotorPortraitGenerator(),
    listPortraitProfiles: (c) => new ListPortraitProfiles(c.resolve('portraitProfileRepo')),
    savePortraitProfile: (c) => new SavePortraitProfile(c.resolve('portraitProfileRepo')),
    deletePortraitProfile: (c) => new DeletePortraitProfile(c.resolve('portraitProfileRepo')),
    draftNpcPortrait: (c) =>
      new DraftNpcPortrait(c.resolve('portraitNpcs'), c.resolve('portraitProfileRepo')),
    generateNpcPortrait: (c) =>
      new GenerateNpcPortrait(
        c.resolve('portraitNpcs'),
        c.resolve('portraitJobRepo'),
        c.resolve('portraitGenerator'),
      ),
    listNpcPortraits: (c) =>
      new ListNpcPortraits(c.resolve('portraitNpcs'), c.resolve('portraitJobRepo')),
    completePortraitJob: (c) =>
      new CompletePortraitJob(
        c.resolve('portraitJobRepo'),
        c.resolve('portraitNpcs'),
        c.resolve('portraitGenerator'),
        c.resolve('portraitFiles'),
      ),
    checkPortraitJob: (c) =>
      new CheckPortraitJob(c.resolve('portraitJobRepo'), c.resolve('completePortraitJob')),
    applyPortrait: (c) =>
      new ApplyPortrait(c.resolve('portraitJobRepo'), c.resolve('portraitNpcs')),
    deletePortraitJob: (c) =>
      new DeletePortraitJob(
        c.resolve('portraitJobRepo'),
        c.resolve('portraitNpcs'),
        c.resolve('portraitFiles'),
      ),
  };

  resolve<K extends keyof Registry>(key: K): Registry[K] {
    const existing = this.singletons[key];
    if (existing) return existing as Registry[K];
    const created = this.factories[key](this);
    this.singletons[key] = created;
    return created;
  }
}

export const container = new Container();
