import sharp from 'sharp';

import type { BattleMapState } from '../../core/use-cases/battle-maps/battle-maps.js';

const cell = 36;
const escape = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!,
  );

export async function battleMapImage({ columns, rows, strokes, tokens }: BattleMapState) {
  const width = columns * cell;
  const height = rows * cell;
  const marks = strokes.map(({ color, points }) => {
    const [[x, y]] = points;
    if (points.length === 1)
      return `<circle cx="${x * cell}" cy="${y * cell}" r="2.5" fill="${color}"/>`;
    const coords = points.map(([px, py]) => `${px * cell},${py * cell}`).join(' ');
    return `<polyline points="${coords}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  });
  const figures = tokens.map(({ x, y, color, name }) => {
    const cx = (x + 0.5) * cell;
    const initials = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => Array.from(word)[0])
      .join('');
    return `<g transform="translate(${cx} ${(y + 0.5) * cell})"><circle r="13" fill="${color}" stroke="#fff" stroke-width="1.5"/><text y="4" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#fff">${escape(initials)}</text></g>`;
  });
  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs><pattern id="grid" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
      <path d="M ${cell} 0 H 0 V ${cell}" fill="none" stroke="#56637b" stroke-width="1.2"/>
      </pattern></defs>
      <rect width="100%" height="100%" fill="#172233"/>
      <rect width="100%" height="100%" fill="url(#grid)"/>
      ${marks.join('')}${figures.join('')}
    </svg>`),
  )
    .png()
    .toBuffer();
}
