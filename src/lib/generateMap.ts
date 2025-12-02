import { curry, pipe } from 'ramda';
import type { Map } from '../types';

const MAX_PLACEMENT_ATTEMPTS = 100;

// Cell type constants
const EMPTY = '0';
const WALL_1 = '1';
const WALL_2 = '2';

// Helper functions
const mapWidth = (map: Map) => map[0].length;
const mapHeight = (map: Map) => map.length;

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomWallType = () => (Math.random() < 0.5 ? WALL_1 : WALL_2);

const isWall = (cell: string) => cell === WALL_1 || cell === WALL_2;

const isInBounds = (
  width: number,
  height: number,
  x: number,
  y: number,
  margin = 0,
) => x >= margin && x < width - margin && y >= margin && y < height - margin;

const manhattanDistance = (x1: number, y1: number, x2: number, y2: number) =>
  Math.abs(x1 - x2) + Math.abs(y1 - y2);

export const findCell = (map: Map, target: string): [number, number] | null => {
  for (let y = 0; y < mapHeight(map); y++) {
    for (let x = 0; x < mapWidth(map); x++) {
      if (map[y][x] === target) return [x, y];
    }
  }
  return null;
};

// Wall building helpers
const drawWallLine = (
  map: Map,
  start: number,
  end: number,
  fixed: number,
  isHorizontal: boolean,
) => {
  for (let i = start; i <= end; i++) {
    const [x, y] = isHorizontal ? [i, fixed] : [fixed, i];
    map[y][x] = randomWallType();
  }
};

const addGapsToWall = (
  map: Map,
  start: number,
  end: number,
  fixed: number,
  isHorizontal: boolean,
) => {
  const numGaps = randomInt(1, 3);
  for (let j = 0; j < numGaps; j++) {
    const gapStart = randomInt(start + 1, end - 2);
    const gapSize = randomInt(1, 3);
    for (let k = 0; k < gapSize; k++) {
      const pos = gapStart + k;
      if (pos >= start && pos <= end) {
        const [x, y] = isHorizontal ? [pos, fixed] : [fixed, pos];
        map[y][x] = EMPTY;
      }
    }
  }
};

/**
 * Places items on the map with spacing constraints
 * @param map - The current map state
 * @param itemChar - The character to place (e.g., 'M', 'H', 'C')
 * @param minCount - Minimum number of items to place
 * @param maxCount - Maximum number of items to place
 * @param minSpacing - Minimum Manhattan distance between items
 * @returns A new map with items placed
 */
function placeItemsWithSpacing(
  itemChar: string,
  minCount: number,
  maxCount: number,
  minSpacing: number,
  map: Map,
): Map {
  const newMap = map.map((row) => [...row]);
  const numItems = randomInt(minCount, maxCount);
  const items: [number, number][] = [];

  for (let i = 0; i < numItems; i++) {
    let itemX: number;
    let itemY: number;
    let attempts = 0;

    do {
      itemX = randomInt(1, mapWidth(newMap) - 2);
      itemY = randomInt(1, mapHeight(newMap) - 2);
      attempts++;

      const isFarEnough = items.every(
        ([x, y]) => manhattanDistance(itemX, itemY, x, y) >= minSpacing,
      );

      if (newMap[itemY][itemX] === EMPTY && isFarEnough) {
        break;
      }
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

// Generates an entirely empty map with the given dimensions
function createEmptyMap(width: number, height: number): Map {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => EMPTY),
  );
}

function buildOuterWalls(map: Map): Map {
  const newMap = map.map((row) => [...row]);

  const width = mapWidth(newMap);
  const height = mapHeight(newMap);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (y === 0 || y === height - 1 || x === 0 || x === width - 1) {
        newMap[y][x] = randomWallType();
      }
    }
  }

  return newMap;
}

function buildInnerWalls(map: Map): Map {
  const newMap = map.map((row) => [...row]);

  const width = mapWidth(newMap);
  const height = mapHeight(newMap);

  // Generate 1-2 horizontal walls
  const numHorizontalWalls = randomInt(1, 2);
  for (let i = 0; i < numHorizontalWalls; i++) {
    const y = randomInt(2, height - 3);
    const startX = 1;
    const endX = width - 2;

    drawWallLine(newMap, startX, endX, y, true);
    addGapsToWall(newMap, startX, endX, y, true);
  }

  // Generate 1-2 vertical walls
  const numVerticalWalls = randomInt(1, 2);
  for (let i = 0; i < numVerticalWalls; i++) {
    const x = randomInt(2, width - 3);
    const startY = 1;
    const endY = height - 2;

    drawWallLine(newMap, startY, endY, x, false);
    addGapsToWall(newMap, startY, endY, x, false);
  }

  // Add 4-6 random wall blocks attached to existing walls
  const numRandomBlocks = randomInt(4, 6);
  for (let i = 0; i < numRandomBlocks; i++) {
    const wallPositions: [number, number][] = [];

    for (let y = 2; y < height - 2; y++) {
      for (let x = 2; x < width - 2; x++) {
        if (isWall(newMap[y][x])) {
          const adjacentEmpty = [
            [y - 1, x],
            [y + 1, x],
            [y, x - 1],
            [y, x + 1],
          ].some(
            ([ny, nx]) =>
              isInBounds(width, height, nx, ny, 1) && newMap[ny][nx] === EMPTY,
          );
          if (adjacentEmpty) {
            wallPositions.push([y, x]);
          }
        }
      }
    }

    if (wallPositions.length > 0) {
      const [wallY, wallX] =
        wallPositions[Math.floor(Math.random() * wallPositions.length)];

      const directions = [
        [wallY - 1, wallX],
        [wallY + 1, wallX],
        [wallY, wallX - 1],
        [wallY, wallX + 1],
      ];
      const emptyDirections = directions.filter(
        ([ny, nx]) =>
          isInBounds(width, height, nx, ny, 1) && newMap[ny][nx] === EMPTY,
      );

      if (emptyDirections.length > 0) {
        const [newY, newX] =
          emptyDirections[Math.floor(Math.random() * emptyDirections.length)];
        newMap[newY][newX] = randomWallType();
      }
    }
  }

  ensureAccessibility(newMap);

  return newMap;
}

// Accessibility checking
function ensureAccessibility(newMap: Map): void {
  const width = mapWidth(newMap);
  const height = mapHeight(newMap);

  // Flood fill from a starting point to find all accessible cells
  const floodFill = (startX: number, startY: number): Set<string> => {
    const visited = new Set<string>();
    const queue: [number, number][] = [[startX, startY]];

    while (queue.length > 0) {
      const [x, y] = queue.shift()!;
      const key = `${x},${y}`;

      if (visited.has(key)) continue;
      if (!isInBounds(width, height, x, y, 1)) continue;
      if (isWall(newMap[y][x])) continue;

      visited.add(key);
      queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }

    return visited;
  };

  // Find a starting point (first empty cell)
  let startX = -1,
    startY = -1;
  for (let y = 1; y < height - 1 && startX === -1; y++) {
    for (let x = 1; x < width - 1; x++) {
      if (newMap[y][x] === EMPTY) {
        startX = x;
        startY = y;
        break;
      }
    }
  }

  if (startX === -1) return; // No empty cells

  // Get all accessible cells from starting point
  const accessible = floodFill(startX, startY);

  // Find all empty cells that should be accessible
  const allEmptyCells: [number, number][] = [];
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      if (newMap[y][x] === EMPTY) {
        allEmptyCells.push([x, y]);
      }
    }
  }

  // Find inaccessible cells
  const inaccessible = allEmptyCells.filter(
    ([x, y]) => !accessible.has(`${x},${y}`),
  );

  // For each inaccessible area, create an opening
  for (const [inX, inY] of inaccessible) {
    // Find the nearest wall that separates this cell from an accessible area
    const queue: [number, number, number][] = [[inX, inY, 0]];
    const visited = new Set<string>();
    visited.add(`${inX},${inY}`);

    while (queue.length > 0) {
      const [x, y] = queue.shift()!;

      const directions = [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ];

      for (const [nx, ny] of directions) {
        if (!isInBounds(width, height, nx, ny, 1)) continue;

        const key = `${nx},${ny}`;
        if (visited.has(key)) continue;
        visited.add(key);

        // If we hit a wall and there's an accessible area on the other side, break through
        if (isWall(newMap[ny][nx])) {
          const wallAdjacent = [
            [nx + 1, ny],
            [nx - 1, ny],
            [nx, ny + 1],
            [nx, ny - 1],
          ];
          const hasAccessibleNeighbor = wallAdjacent.some(([ax, ay]) =>
            accessible.has(`${ax},${ay}`),
          );

          if (hasAccessibleNeighbor) {
            newMap[ny][nx] = EMPTY;
            return ensureAccessibility(newMap); // Re-check recursively
          }
          continue; // Don't continue through walls
        }

        // Continue searching through empty spaces
        if (newMap[ny][nx] === EMPTY) {
          queue.push([nx, ny, 0]);
        }
      }
    }
  }
}

function placeExit(existingMap: Map): Map {
  const map = existingMap.map((row) => [...row]);
  const width = mapWidth(map);
  const height = mapHeight(map);

  const exitWall = randomInt(0, 3);
  let exitX, exitY;
  switch (exitWall) {
    case 0: // top wall
      exitX = randomInt(1, width - 2);
      exitY = 0;
      break;
    case 1: // bottom wall
      exitX = randomInt(1, width - 2);
      exitY = height - 1;
      break;
    case 2: // left wall
      exitX = 0;
      exitY = randomInt(1, height - 2);
      break;
    default: // right wall
      exitX = width - 1;
      exitY = randomInt(1, height - 2);
      break;
  }

  map[exitY][exitX] = 'X';

  return map;
}

function placePlayerStart(existingMap: Map): Map {
  const map = existingMap.map((row) => [...row]);

  const width = mapWidth(map);
  const height = mapHeight(map);

  const exit = findCell(map, 'X');
  if (!exit) return map;

  const [exitX, exitY] = exit;
  const minDistance = Math.max(width, height) / 2;

  let playerX, playerY;
  let attempts = 0;
  do {
    playerX = randomInt(1, width - 2);
    playerY = randomInt(1, height - 2);
    attempts++;
  } while (
    attempts < MAX_PLACEMENT_ATTEMPTS &&
    (map[playerY][playerX] !== EMPTY ||
      manhattanDistance(playerX, playerY, exitX, exitY) < minDistance)
  );

  if (attempts < MAX_PLACEMENT_ATTEMPTS) {
    map[playerY][playerX] = 'P';
  }

  return map;
}

export function generateMap(width: number, height: number): Map {
  const map = pipe(
    buildOuterWalls,
    buildInnerWalls,
    placeExit,
    placePlayerStart,
    placeItemsWithSpacingCurried('M', 5, 10, 4),
    placeItemsWithSpacingCurried('H', 2, 3, 5),
    placeItemsWithSpacingCurried('C', 3, 5, 4),
    placeItemsWithSpacingCurried('W', 1, 3, 6),
    placeItemsWithSpacingCurried('T', 0, 1, 0),
  )(createEmptyMap(width, height)) as Map;

  return map;
}
