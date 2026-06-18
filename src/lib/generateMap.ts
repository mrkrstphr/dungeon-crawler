import { curry, pipe } from 'ramda';
import { Tiles, type Map, type TileType } from '../types';
import { findCell, mapHeight, mapWidth, randomWallType } from './map';
import { randomInt } from './randomInt';

const MAX_PLACEMENT_ATTEMPTS = 200;

// ─── Geometry helpers ────────────────────────────────────────────────────────

const manhattanDistance = (x1: number, y1: number, x2: number, y2: number) =>
  Math.abs(x1 - x2) + Math.abs(y1 - y2);

interface Rect {
  x: number; // left col (inclusive)
  y: number; // top row (inclusive)
  w: number; // width  (cols)
  h: number; // height (rows)
}

const rectCenter = (r: Rect): [number, number] => [
  Math.floor(r.x + r.w / 2),
  Math.floor(r.y + r.h / 2),
];

const rectsOverlap = (a: Rect, b: Rect, margin = 2) =>
  a.x - margin < b.x + b.w &&
  a.x + a.w + margin > b.x &&
  a.y - margin < b.y + b.h &&
  a.y + a.h + margin > b.y;

// ─── Base map ────────────────────────────────────────────────────────────────

function createWallMap(width: number, height: number): Map {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => randomWallType()),
  );
}

// ─── Room carving ────────────────────────────────────────────────────────────

function carveRoom(map: Map, room: Rect): void {
  for (let y = room.y; y < room.y + room.h; y++) {
    for (let x = room.x; x < room.x + room.w; x++) {
      map[y][x] = Tiles.EMPTY;
    }
  }
}

// ─── Hallway carving ─────────────────────────────────────────────────────────

function carveHorizontal(map: Map, x1: number, x2: number, y: number): void {
  const [minX, maxX] = x1 < x2 ? [x1, x2] : [x2, x1];
  for (let x = minX; x <= maxX; x++) {
    map[y][x] = Tiles.EMPTY;
  }
}

function carveVertical(map: Map, y1: number, y2: number, x: number): void {
  const [minY, maxY] = y1 < y2 ? [y1, y2] : [y2, y1];
  for (let y = minY; y <= maxY; y++) {
    map[y][x] = Tiles.EMPTY;
  }
}

function connectRooms(map: Map, a: Rect, b: Rect): void {
  const [ax, ay] = rectCenter(a);
  const [bx, by] = rectCenter(b);

  // Randomly choose between H-then-V or V-then-H
  if (Math.random() < 0.5) {
    carveHorizontal(map, ax, bx, ay);
    carveVertical(map, ay, by, bx);
  } else {
    carveVertical(map, ay, by, ax);
    carveHorizontal(map, ax, bx, by);
  }
}

// ─── Room generation ─────────────────────────────────────────────────────────

function generateRooms(
  width: number,
  height: number,
  minRooms: number,
  maxRooms: number,
): Rect[] {
  const rooms: Rect[] = [];
  const targetCount = randomInt(minRooms, maxRooms);

  for (let attempt = 0; attempt < 200; attempt++) {
    if (rooms.length >= targetCount) break;

    const w = randomInt(5, 12);
    const h = randomInt(4, 9);
    const x = randomInt(2, width - w - 2);
    const y = randomInt(2, height - h - 2);
    const room: Rect = { x, y, w, h };

    if (!rooms.some((r) => rectsOverlap(r, room))) {
      rooms.push(room);
    }
  }

  return rooms;
}

// ─── Full map builder ────────────────────────────────────────────────────────

function buildDungeon(width: number, height: number): Map {
  const map = createWallMap(width, height);

  // Main rooms (6–10) — all connected
  const mainRooms = generateRooms(width, height, 6, 10);
  mainRooms.forEach((r) => carveRoom(map, r));

  // Connect rooms in order (like a spanning tree)
  for (let i = 1; i < mainRooms.length; i++) {
    connectRooms(map, mainRooms[i - 1], mainRooms[i]);
  }

  // Also connect a few random pairs for loops
  const extraConnections = randomInt(1, 3);
  for (let i = 0; i < extraConnections; i++) {
    const a = mainRooms[randomInt(0, mainRooms.length - 1)];
    const b = mainRooms[randomInt(0, mainRooms.length - 1)];
    if (a !== b) connectRooms(map, a, b);
  }

  // Hidden rooms (2–4) — carved but NOT connected by hallways
  const hiddenRooms = generateRooms(width, height, 2, 4);
  hiddenRooms.forEach((r) => {
    // Only carve if it doesn't overlap main rooms
    if (!mainRooms.some((mr) => rectsOverlap(mr, r, 1))) {
      carveRoom(map, r);
    }
  });

  return map;
}

// ─── Item placement ──────────────────────────────────────────────────────────

function placeItemsWithSpacing(
  itemChar: TileType,
  minCount: number,
  maxCount: number,
  minSpacing: number,
  map: Map,
): Map {
  const newMap = map.map((row) => [...row]);
  const numItems = randomInt(minCount, maxCount);
  const items: [number, number][] = [];

  for (let i = 0; i < numItems; i++) {
    let itemX = 0;
    let itemY = 0;
    let attempts = 0;

    do {
      itemX = randomInt(1, mapWidth(newMap) - 2);
      itemY = randomInt(1, mapHeight(newMap) - 2);
      attempts++;

      const isFarEnough = items.every(
        ([x, y]) => manhattanDistance(itemX, itemY, x, y) >= minSpacing,
      );

      if (newMap[itemY][itemX] === Tiles.EMPTY && isFarEnough) break;
    } while (attempts < MAX_PLACEMENT_ATTEMPTS);

    if (attempts < MAX_PLACEMENT_ATTEMPTS) {
      newMap[itemY][itemX] = itemChar;
      items.push([itemX, itemY]);
    }
  }

  return newMap;
}

const placeItemsWithSpacingCurried = curry(placeItemsWithSpacing) as (
  itemChar: string,
  minCount: number,
  maxCount: number,
  minSpacing: number,
) => (map: Map) => Map;

// ─── Exit & player placement ─────────────────────────────────────────────────

function placeExit(map: Map): Map {
  const newMap = map.map((row) => [...row]);
  const width = mapWidth(newMap);
  const height = mapHeight(newMap);

  // Find all empty cells and pick one far from edges for the exit
  const candidates: [number, number][] = [];
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      if (newMap[y][x] === Tiles.EMPTY) candidates.push([x, y]);
    }
  }

  if (candidates.length === 0) return newMap;
  const [exitX, exitY] = candidates[randomInt(0, candidates.length - 1)];
  newMap[exitY][exitX] = Tiles.EXIT;
  return newMap;
}

function placePlayerStart(map: Map): Map {
  const newMap = map.map((row) => [...row]);
  const width = mapWidth(newMap);
  const height = mapHeight(newMap);

  const exit = findCell(newMap, Tiles.EXIT);
  if (!exit) return newMap;

  const [exitX, exitY] = exit;
  const minDistance = Math.max(width, height) / 3;

  let playerX = 0;
  let playerY = 0;
  let attempts = 0;

  do {
    playerX = randomInt(1, width - 2);
    playerY = randomInt(1, height - 2);
    attempts++;
  } while (
    attempts < MAX_PLACEMENT_ATTEMPTS &&
    (newMap[playerY][playerX] !== Tiles.EMPTY ||
      manhattanDistance(playerX, playerY, exitX, exitY) < minDistance)
  );

  if (attempts < MAX_PLACEMENT_ATTEMPTS) {
    newMap[playerY][playerX] = Tiles.PLAYER;
  }

  return newMap;
}

// ─── Public API ──────────────────────────────────────────────────────────────

export function generateMap(width: number, height: number): Map {
  const rawMap = buildDungeon(width, height);

  const map = pipe(
    placeExit,
    placePlayerStart,
    placeItemsWithSpacingCurried(Tiles.MONSTER, 8, 16, 5),
    placeItemsWithSpacingCurried(Tiles.HEALTH, 3, 5, 8),
    placeItemsWithSpacingCurried(Tiles.COIN, 6, 10, 4),
    placeItemsWithSpacingCurried(Tiles.WEB, 2, 4, 8),
    placeItemsWithSpacingCurried(Tiles.TREASURE, 1, 3, 10),
  )(rawMap) as Map;

  return map;
}
