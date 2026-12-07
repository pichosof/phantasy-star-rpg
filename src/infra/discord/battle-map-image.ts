import sharp from 'sharp';

import {
  type BattleMapCombat,
  type BattleMapState,
  BattleMapError,
  playerBattleMap,
} from '../../core/use-cases/battle-maps/battle-maps.js';
import {
  terrainArt,
  terrainTransform,
  type TerrainPiece,
} from '../../core/use-cases/battle-maps/terrain.js';

const cell = 36;
function drawTerrain(piece: TerrainPiece) {
  const [fill, stroke, path, silhouette] = terrainArt[piece.kind];
  return `<g transform="${terrainTransform(piece)}">${silhouette ? '' : `<rect width="1" height="1" fill="${fill}"/>`}<path d="${path}" fill="${silhouette ? fill : 'none'}" stroke="${stroke}" stroke-width=".045" stroke-linejoin="round"/></g>`;
}
const escape = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!,
  );

function drawMark(mark: NonNullable<BattleMapState['marks']>[number]) {
  const { color } = mark;
  if (mark.kind === 'label') {
    const [x, y] = mark.at;
    return `<text x="${x * cell}" y="${y * cell}" fill="${color}" font-size="16" font-family="sans-serif" font-weight="bold" text-anchor="middle">${escape(mark.text)}</text>`;
  }
  const [ax, ay] = mark.from.map((v) => v * cell);
  const [bx, by] = mark.to.map((v) => v * cell);
  const dx = bx - ax;
  const dy = by - ay;
  const region = `fill="${color}" fill-opacity=".27" stroke="${color}" stroke-width="2"`;
  if (mark.kind === 'area')
    return `<rect x="${Math.min(ax, bx)}" y="${Math.min(ay, by)}" width="${Math.abs(dx)}" height="${Math.abs(dy)}" ${region}/>`;
  if (mark.kind === 'burst')
    return `<circle cx="${ax}" cy="${ay}" r="${Math.hypot(dx, dy)}" ${region}/>`;
  if (mark.kind === 'cone')
    return `<polygon points="${ax},${ay} ${bx - dy},${by + dx} ${bx + dy},${by - dx}" ${region}/>`;
  const dash = mark.kind === 'door' ? ' stroke-dasharray="7 4"' : '';
  const lineWidth = mark.kind === 'wall' ? 7 : mark.kind === 'line' ? 24 : 4;
  return `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="${lineWidth}"${dash}${mark.kind === 'line' ? ' stroke-opacity=".52"' : ''}/>`;
}

export async function battleMapImage(state: BattleMapState, combat?: BattleMapCombat) {
  const {
    columns,
    rows,
    strokes,
    tokens,
    fog = [],
    marks: shapes = [],
    background,
    terrain = [],
  } = playerBattleMap(state);
  const width = columns * cell;
  const height = rows * cell;
  const marks = strokes.map(({ color, points }) => {
    const [[x, y]] = points;
    if (points.length === 1)
      return `<circle cx="${x * cell}" cy="${y * cell}" r="2.5" fill="${color}"/>`;
    const coords = points.map(([px, py]) => `${px * cell},${py * cell}`).join(' ');
    return `<polyline points="${coords}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  });
  const cover = new Set(fog);
  let backdrop = '';
  if (background) {
    const bytes = Buffer.from(background.jpeg, 'base64');
    try {
      const info = await sharp(bytes, { limitInputPixels: 4_000_000 }).metadata();
      if (
        info.format !== 'jpeg' ||
        !info.width ||
        !info.height ||
        info.width * info.height > 4_000_000
      )
        throw new Error('Invalid image');
    } catch {
      throw new BattleMapError(400, 'Invalid battle map JPEG background.');
    }
    backdrop = `<image href="data:image/jpeg;base64,${bytes.toString('base64')}" x="${background.x * cell}" y="${background.y * cell}" width="${background.width * cell}" height="${background.height * cell}" preserveAspectRatio="none"/>`;
  }
  const figures = tokens.map(({ x, y, color, name, size = 1, combatantId }) => {
    const cx = (x + size / 2) * cell;
    const number = / #(\d+)$/.exec(name)?.[1];
    const initials =
      name
        .replace(/ #\d+$/, '')
        .trim()
        .split(/\s+/)
        .slice(0, number ? 1 : 2)
        .map((word) => Array.from(word)[0])
        .join('') + (number ?? '');
    const active = combatantId && combatantId === combat?.activeId;
    const defeated = combatantId && combat?.defeatedIds.includes(combatantId);
    const radius = 13 * size;
    return `<g transform="translate(${cx} ${(y + size / 2) * cell})"><circle r="${radius}" fill="${color}" stroke="${active ? '#ffd86a' : '#fff'}" stroke-width="${active ? 4 : 1.5}"/><text y="${4 * size}" text-anchor="middle" font-family="sans-serif" font-size="${11 * size}" font-weight="bold" fill="#fff">${escape(initials)}</text>${defeated ? `<path d="M -${radius * 0.7} -${radius * 0.7} L ${radius * 0.7} ${radius * 0.7} M ${radius * 0.7} -${radius * 0.7} L -${radius * 0.7} ${radius * 0.7}" stroke="#ff7979" stroke-width="3"/>` : ''}</g>`;
  });
  const visibleMarks = shapes.filter(
    (mark) =>
      mark.kind !== 'label' ||
      !cover.has(
        Math.min(rows - 1, Math.floor(mark.at[1])) * columns +
          Math.min(columns - 1, Math.floor(mark.at[0])),
      ),
  );
  const fogTiles = fog.map(
    (index) =>
      `<rect x="${(index % columns) * cell}" y="${Math.floor(index / columns) * cell}" width="${cell}" height="${cell}" fill="#0b111c"/>`,
  );
  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs><pattern id="grid" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
      <path d="M ${cell} 0 H 0 V ${cell}" fill="none" stroke="#56637b" stroke-width="1.2"/>
      </pattern></defs>
      <rect width="100%" height="100%" fill="#172233"/>
      ${backdrop}
      <g transform="scale(${cell})">${terrain.map(drawTerrain).join('')}</g>
      <rect width="100%" height="100%" fill="url(#grid)"/>
      ${marks.join('')}${visibleMarks.map(drawMark).join('')}${figures.join('')}${fogTiles.join('')}
    </svg>`),
  )
    .png()
    .toBuffer();
}
