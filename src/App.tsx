import { curry, pipe } from 'ramda';
import { useState } from 'react';
import { FaRegHeart, FaSpaghettiMonsterFlying } from 'react-icons/fa6';
import { GiSpiderWeb } from 'react-icons/gi';
import { LuSword } from 'react-icons/lu';
import { PiCoinLight, PiStairs, PiTreasureChestThin } from 'react-icons/pi';

const GRID_WIDTH = 16;
const GRID_HEIGHT = 24;

type Map = string[][];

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
  const numItems =
    Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount;
  const items: [number, number][] = [];

  for (let i = 0; i < numItems; i++) {
    let itemX: number;
    let itemY: number;
    let attempts = 0;
    const maxAttempts = 100;

    do {
      itemX = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
      itemY = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
      attempts++;

      const isFarEnough = items.every(
        ([x, y]) => Math.abs(itemX - x) + Math.abs(itemY - y) >= minSpacing,
      );

      if (newMap[itemY][itemX] === '0' && isFarEnough) {
        break;
      }
    } while (attempts < maxAttempts);

    if (attempts < maxAttempts) {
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

function createEmptyMap() {
  const map: Map = [];

  // for now, let's make an empty map GRID_WIDTH x GRID_HEIGHT
  for (let y = 0; y < GRID_HEIGHT; y++) {
    const row: string[] = [];
    for (let x = 0; x < GRID_WIDTH; x++) {
      row.push('0'); // 0 represents an empty cell
    }
    map.push(row);
  }

  return map;
}

function buildOuterWalls(map: Map) {
  const newMap = map.map((row) => [...row]);

  // fill the outer walls
  for (let y = 0; y < GRID_HEIGHT; y++) {
    for (let x = 0; x < GRID_WIDTH; x++) {
      if (y === 0 || y === GRID_HEIGHT - 1 || x === 0 || x === GRID_WIDTH - 1) {
        // assign to either 1 or 2 randomly for some variation
        newMap[y][x] = Math.random() < 0.5 ? '1' : '2';
      }
    }
  }

  return newMap;
}

function buildInnerWalls(map: Map) {
  const newMap = map.map((row) => [...row]);

  // generate 1-2 horizontal walls
  const numHorizontalWalls = Math.floor(Math.random() * 2) + 1;
  const horizontalWalls = [];
  for (let i = 0; i < numHorizontalWalls; i++) {
    const y = Math.floor(Math.random() * (GRID_HEIGHT - 4)) + 2;
    const startX = 1;
    const endX = GRID_WIDTH - 2;
    horizontalWalls.push({ y, startX, endX });

    // draw the horizontal wall
    for (let x = startX; x <= endX; x++) {
      newMap[y][x] = Math.random() < 0.5 ? '1' : '2';
    }

    // break up the wall with 1-3 random gaps
    const numGaps = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < numGaps; j++) {
      const gapStart =
        Math.floor(Math.random() * (endX - startX - 2)) + startX + 1;
      const gapSize = Math.floor(Math.random() * 3) + 1;
      for (let k = 0; k < gapSize; k++) {
        const gapX = gapStart + k;
        if (gapX >= startX && gapX <= endX) {
          newMap[y][gapX] = '0';
        }
      }
    }
  }

  // generate 1-2 vertical walls
  const numVerticalWalls = Math.floor(Math.random() * 2) + 1;
  const verticalWalls = [];
  for (let i = 0; i < numVerticalWalls; i++) {
    const x = Math.floor(Math.random() * (GRID_WIDTH - 4)) + 2;
    const startY = 1;
    const endY = GRID_HEIGHT - 2;
    verticalWalls.push({ x, startY, endY });

    // draw the vertical wall
    for (let y = startY; y <= endY; y++) {
      newMap[y][x] = Math.random() < 0.5 ? '1' : '2';
    }

    // break up the wall with 1-3 random gaps
    const numGaps = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < numGaps; j++) {
      const gapStart =
        Math.floor(Math.random() * (endY - startY - 2)) + startY + 1;
      const gapSize = Math.floor(Math.random() * 3) + 1;
      for (let k = 0; k < gapSize; k++) {
        const gapY = gapStart + k;
        if (gapY >= startY && gapY <= endY) {
          newMap[gapY][x] = '0';
        }
      }
    }
  }

  // add 4-6 random wall blocks attached to existing walls
  const numRandomBlocks = Math.floor(Math.random() * 3) + 4;
  for (let i = 0; i < numRandomBlocks; i++) {
    // find all existing wall positions (excluding outer walls)
    const wallPositions = [];
    for (let y = 2; y < GRID_HEIGHT - 2; y++) {
      for (let x = 2; x < GRID_WIDTH - 2; x++) {
        if (newMap[y][x] === '1' || newMap[y][x] === '2') {
          // check if there's an adjacent empty cell
          const adjacentEmpty = [
            [y - 1, x],
            [y + 1, x],
            [y, x - 1],
            [y, x + 1],
          ].some(
            ([ny, nx]) =>
              ny > 0 &&
              ny < GRID_HEIGHT - 1 &&
              nx > 0 &&
              nx < GRID_WIDTH - 1 &&
              newMap[ny][nx] === '0',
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

      // try to place a block adjacent to this wall
      const directions = [
        [wallY - 1, wallX],
        [wallY + 1, wallX],
        [wallY, wallX - 1],
        [wallY, wallX + 1],
      ];
      const emptyDirections = directions.filter(
        ([ny, nx]) =>
          ny > 0 &&
          ny < GRID_HEIGHT - 1 &&
          nx > 0 &&
          nx < GRID_WIDTH - 1 &&
          newMap[ny][nx] === '0',
      );

      if (emptyDirections.length > 0) {
        const [newY, newX] =
          emptyDirections[Math.floor(Math.random() * emptyDirections.length)];
        newMap[newY][newX] = Math.random() < 0.5 ? '1' : '2';
      }
    }
  }

  // ensure all areas are accessible using flood fill
  const ensureAccessibility = () => {
    // flood fill from a starting point to find all accessible cells
    const floodFill = (startX: number, startY: number): Set<string> => {
      const visited = new Set<string>();
      const queue: [number, number][] = [[startX, startY]];

      while (queue.length > 0) {
        const [x, y] = queue.shift()!;
        const key = `${x},${y}`;

        if (visited.has(key)) continue;
        if (x < 1 || x >= GRID_WIDTH - 1 || y < 1 || y >= GRID_HEIGHT - 1)
          continue;
        if (newMap[y][x] === '1' || newMap[y][x] === '2') continue;

        visited.add(key);

        // add adjacent cells
        queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
      }

      return visited;
    };

    // find a starting point (first empty cell)
    let startX = -1,
      startY = -1;
    for (let y = 1; y < GRID_HEIGHT - 1 && startX === -1; y++) {
      for (let x = 1; x < GRID_WIDTH - 1; x++) {
        if (newMap[y][x] === '0') {
          startX = x;
          startY = y;
          break;
        }
      }
    }

    if (startX === -1) return; // no empty cells

    // get all accessible cells from starting point
    const accessible = floodFill(startX, startY);

    // find all empty cells that should be accessible
    const allEmptyCells: [number, number][] = [];
    for (let y = 1; y < GRID_HEIGHT - 1; y++) {
      for (let x = 1; x < GRID_WIDTH - 1; x++) {
        if (newMap[y][x] === '0') {
          allEmptyCells.push([x, y]);
        }
      }
    }

    // find inaccessible cells
    const inaccessible = allEmptyCells.filter(
      ([x, y]) => !accessible.has(`${x},${y}`),
    );

    // for each inaccessible area, create an opening
    for (const [inX, inY] of inaccessible) {
      // find the nearest wall that separates this cell from an accessible area
      const queue: [number, number, number][] = [[inX, inY, 0]]; // x, y, distance
      const visited = new Set<string>();
      visited.add(`${inX},${inY}`);

      while (queue.length > 0) {
        const [x, y, dist] = queue.shift()!;

        // check all four directions
        const directions = [
          [x + 1, y],
          [x - 1, y],
          [x, y + 1],
          [x, y - 1],
        ];

        for (const [nx, ny] of directions) {
          if (nx < 1 || nx >= GRID_WIDTH - 1 || ny < 1 || ny >= GRID_HEIGHT - 1)
            continue;

          const key = `${nx},${ny}`;
          if (visited.has(key)) continue;
          visited.add(key);

          // if we hit a wall and there's an accessible area on the other side, break through
          if (newMap[ny][nx] === '1' || newMap[ny][nx] === '2') {
            // check if any cell adjacent to this wall is accessible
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
              // break through this wall
              newMap[ny][nx] = '0';
              return ensureAccessibility(); // re-check recursively
            }
            // don't continue through walls
            continue;
          }

          // continue searching through empty spaces
          if (newMap[ny][nx] === '0') {
            queue.push([nx, ny, dist + 1]);
          }
        }
      }
    }
  };

  ensureAccessibility();

  return newMap;
}

function placeExit(existingMap: Map) {
  const map = existingMap.map((row) => [...row]);

  // add our exit in a random wall
  const exitWall = Math.floor(Math.random() * 4);
  let exitX, exitY;
  switch (exitWall) {
    case 0: // top wall
      exitX = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
      exitY = 0;
      break;
    case 1: // bottom wall
      exitX = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
      exitY = GRID_HEIGHT - 1;
      break;
    case 2: // left wall
      exitX = 0;
      exitY = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
      break;
    default: // right wall
      exitX = GRID_WIDTH - 1;
      exitY = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
      break;
  }

  map[exitY][exitX] = 'X';

  return map;
}

function placePlayerStart(existingMap: Map) {
  const map = existingMap.map((row) => [...row]);
  // getExit position
  let exitX = -1;
  let exitY = -1;
  for (let y = 0; y < GRID_HEIGHT; y++) {
    for (let x = 0; x < GRID_WIDTH; x++) {
      if (map[y][x] === 'X') {
        exitX = x;
        exitY = y;
        break;
      }
    }
    if (exitX !== -1) break;
  }

  // add the players starting position, which should be far away from the exit
  let playerX, playerY;
  do {
    playerX = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
    playerY = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
  } while (
    map[playerY][playerX] !== '0' ||
    Math.abs(playerX - exitX) + Math.abs(playerY - exitY) <
      Math.max(GRID_WIDTH, GRID_HEIGHT) / 2
  );

  map[playerY][playerX] = 'P';

  return map;
}

function generateMap() {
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
  )(createEmptyMap()) as Map;

  // debug
  for (const row of map) {
    console.log(row.join(' '));
  }

  return map;
}

function App() {
  const [map, setMap] = useState(generateMap());

  return (
    <div className="p-3 text-center">
      <h1 className="text-2xl mb-8">Paper Dungeon Generator</h1>
      <div className="items-center flex flex-col gap-px mb-8">
        {map.map((row, y) => (
          <div key={y} className="flex items-center gap-px">
            {row.map((cell, x) => (
              <div
                key={x}
                className={`flex items-center justify-center size-6 border border-stone-300 dark:border-stone-800 rounded-sm ${
                  cell === '1'
                    ? 'bg-stone-200 dark:bg-stone-700'
                    : cell === '2'
                    ? 'bg-stone-300 dark:bg-stone-600'
                    : 'bg-transparent'
                }`}
              >
                {cell === 'X' && (
                  <PiStairs className="size-4 fill-black dark:fill-white" />
                )}
                {cell === 'P' && (
                  <LuSword className="size-4 fill-black dark:fill-white" />
                )}
                {cell === 'M' && (
                  <FaSpaghettiMonsterFlying className="size-4 fill-black dark:fill-white" />
                )}
                {cell === 'H' && (
                  <FaRegHeart className="size-4 fill-black dark:fill-white" />
                )}
                {cell === 'C' && (
                  <PiCoinLight className="size-4 fill-black dark:fill-white" />
                )}
                {cell === 'T' && (
                  <PiTreasureChestThin className="size-4 fill-black dark:fill-white" />
                )}
                {cell === 'W' && (
                  <GiSpiderWeb className="size-4 fill-black dark:fill-white" />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => setMap(generateMap())}
      >
        Generate New Map
      </button>
    </div>
  );
}

export default App;
