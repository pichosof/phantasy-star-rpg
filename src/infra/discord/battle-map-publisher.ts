import { DiscordAPIError, REST, RESTJSONErrorCodes, Routes, type APIMessage } from 'discord.js';

import {
  type BattleMap,
  type BattleMapCombat,
  BattleMapError,
  type BattleMapPublisher,
} from '../../core/use-cases/battle-maps/battle-maps.js';
import { env } from '../config/env.js';

import { battleMapImage } from './battle-map-image.js';

const columnLabel = (index: number) =>
  (index >= 26 ? 'A' : '') + String.fromCharCode(65 + (index % 26));

export class DiscordBattleMapPublisher implements BattleMapPublisher {
  private readonly rest = env.DISCORD
    ? new REST({ version: '10' }).setToken(env.DISCORD.token)
    : null;

  async publish(map: BattleMap, channelId: string, combat?: BattleMapCombat): Promise<string> {
    if (!this.rest) throw new BattleMapError(422, 'Discord is disabled on this server.');
    const filename = 'battle-map.png';
    const files = [{ name: filename, data: await battleMapImage(map.state, combat) }];
    const body = {
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: map.name,
          image: { url: `attachment://${filename}` },
          footer: { text: '5 ft per square' },
          ...(map.state.tokens.length
            ? {
                description: map.state.tokens
                  .map((token) => `${token.name} · ${columnLabel(token.x)}${token.y + 1}`)
                  .join('\n')
                  .slice(0, 4000),
              }
            : {}),
        },
      ],
      attachments: [{ id: '0', filename }],
    };
    if (map.messageId) {
      try {
        const updated = await this.rest.patch(Routes.channelMessage(channelId, map.messageId), {
          body,
          files,
        });
        return (updated as APIMessage).id;
      } catch (err) {
        if (!(err instanceof DiscordAPIError) || err.code !== RESTJSONErrorCodes.UnknownMessage)
          throw err;
      }
    }
    const created = await this.rest.post(Routes.channelMessages(channelId), {
      body: { ...body, nonce: `map-${map.id}-${map.version}`, enforce_nonce: true },
      files,
    });
    return (created as APIMessage).id;
  }
}
