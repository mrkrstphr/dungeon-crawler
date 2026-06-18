import { useEffect, useRef } from 'react';
import { useStartMoveAction } from '../hooks/actions/useStartMoveAction';
import { useMode } from '../hooks/useMode';
import { useRoll } from '../hooks/useRoll';
import { useSettings } from '../hooks/useSettings';
import { computeAllowedMoves } from '../lib/computeAllowedMoves';
import { isWall } from '../lib/map';
import { Tiles, type Map } from '../types';

// ─── Colours ─────────────────────────────────────────────────────────────────

const DARK = {
  wall1:    '#2a1f1a',
  wall2:    '#1e1712',
  floor:    '#3d2e20',
  void:     '#0a0806',
  allowed:  'rgba(100,160,255,0.35)',
  player:   '#f0c040',
  monster:  '#c0392b',
  health:   '#e74c3c',
  coin:     '#f1c40f',
  treasure: '#9b59b6',
  exit:     '#2ecc71',
  web:      '#7f8c8d',
  text:     '#fff',
};

// Emoji/symbol to draw per tile
const TILE_GLYPHS: Partial<Record<string, string>> = {
  [Tiles.PLAYER]:   '🧙',
  [Tiles.MONSTER]:  '👾',
  [Tiles.HEALTH]:   '❤️',
  [Tiles.COIN]:     '🪙',
  [Tiles.TREASURE]: '📦',
  [Tiles.EXIT]:     '🪜',
  [Tiles.WEB]:      '🕸',
};

// ─── Component ───────────────────────────────────────────────────────────────

export function GameMap({
  map,
  playerPosition,
}: {
  className?: string;
  map: Map;
  playerPosition: [number, number];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mode = useMode();
  const { moveAnyDirection } = useSettings();
  const roll = useRoll();
  const startMove = useStartMoveAction();

  const allowedMoves =
    mode === 'selectMove' && roll
      ? computeAllowedMoves(map, playerPosition, roll, moveAnyDirection)
      : new Set<string>();

  // ── Draw ──────────────────────────────────────────────────────────────────

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rows = map.length;
    const cols = map[0].length;

    // Fit the canvas to its CSS size
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width  = W;
    canvas.height = H;

    const cellW = W / cols;
    const cellH = H / rows;

    ctx.clearRect(0, 0, W, H);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const raw  = map[y][x];
        const cell = playerPosition[0] === x && playerPosition[1] === y
          ? Tiles.PLAYER : raw;
        const px   = x * cellW;
        const py   = y * cellH;
        const key  = `${x},${y}`;

        // Background
        let bg = DARK.void;
        if (isWall(cell))            bg = cell === Tiles.WALL_1 ? DARK.wall1 : DARK.wall2;
        else if (cell !== Tiles.EMPTY) bg = DARK.floor;
        else                           bg = DARK.floor;

        if (allowedMoves.has(key))   bg = DARK.allowed;

        ctx.fillStyle = bg;
        ctx.fillRect(px, py, cellW, cellH);

        // Subtle grid lines on floor
        if (!isWall(cell)) {
          ctx.strokeStyle = 'rgba(0,0,0,0.18)';
          ctx.lineWidth   = 0.5;
          ctx.strokeRect(px, py, cellW, cellH);
        }

        // Wall texture
        if (isWall(cell)) {
          ctx.fillStyle = cell === Tiles.WALL_1
            ? 'rgba(255,255,255,0.03)'
            : 'rgba(0,0,0,0.2)';
          ctx.fillRect(px + 1, py + 1, cellW - 2, cellH - 2);
        }

        // Glyph
        const glyph = TILE_GLYPHS[cell];
        if (glyph) {
          const fontSize = Math.min(cellW, cellH) * 0.72;
          ctx.font      = `${fontSize}px serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(glyph, px + cellW / 2, py + cellH / 2 + 1);
        }

        // Allowed-move ring
        if (allowedMoves.has(key) && cell !== Tiles.PLAYER) {
          ctx.strokeStyle = 'rgba(120,180,255,0.8)';
          ctx.lineWidth   = 1.5;
          ctx.strokeRect(px + 1, py + 1, cellW - 2, cellH - 2);
        }
      }
    }
  }, [map, playerPosition, allowedMoves]);

  // ── Click → move ──────────────────────────────────────────────────────────

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (mode !== 'selectMove' || !roll) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect   = canvas.getBoundingClientRect();
    const cols   = map[0].length;
    const rows   = map.length;
    const cellW  = canvas.offsetWidth  / cols;
    const cellH  = canvas.offsetHeight / rows;

    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const x  = Math.floor(mx / cellW);
    const y  = Math.floor(my / cellH);

    if (allowedMoves.has(`${x},${y}`)) {
      startMove(x, y);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      style={{ width: '100%', height: '100%', display: 'block', cursor: mode === 'selectMove' ? 'crosshair' : 'default' }}
    />
  );
}
