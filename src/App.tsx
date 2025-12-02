import { useState } from 'react';
import { LuSword } from 'react-icons/lu';
import { PiStairs } from 'react-icons/pi';

const GRID_WIDTH = 16;
const GRID_HEIGHT = 24;

function generateMap() {
  const map: string[][] = [];
  // for now, let's make an empty map GRID_WIDTH x GRID_HEIGHT
  for (let y = 0; y < GRID_HEIGHT; y++) {
    const row: string[] = [];
    for (let x = 0; x < GRID_WIDTH; x++) {
      row.push('0'); // 0 represents an empty cell
    }
    map.push(row);
  }

  // fill the outer walls
  for (let y = 0; y < GRID_HEIGHT; y++) {
    for (let x = 0; x < GRID_WIDTH; x++) {
      if (y === 0 || y === GRID_HEIGHT - 1 || x === 0 || x === GRID_WIDTH - 1) {
        // assign to either 1 or 2 randomly for some variation
        map[y][x] = Math.random() < 0.5 ? '1' : '2';
      }
    }
  }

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
  console.log(`Exit at (${exitX}, ${exitY}) on wall ${exitWall}`);
  map[exitY][exitX] = 'X';

  // generate between 4 and 8 inner walls
  const numberOfInnerWalls = Math.floor(Math.random() * 5) + 4;

  // each inner wall can contain between 1 and 8 segments that are either horizontal or vertical from another segment
  for (let i = 0; i < numberOfInnerWalls; i++) {
    const wallLength = Math.floor(Math.random() * 8) + 1;
    let startX = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
    let startY = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
    const horizontal = Math.random() < 0.5;

    for (let j = 0; j < wallLength; j++) {
      if (
        startX > 0 &&
        startX < GRID_WIDTH - 1 &&
        startY > 0 &&
        startY < GRID_HEIGHT - 1
      ) {
        map[startY][startX] = Math.random() < 0.5 ? '1' : '2';
      }
      if (horizontal) {
        startX += 1;
      } else {
        startY += 1;
      }
    }
  }

  // add the players starting position, which should be far away from the exit
  let playerX, playerY;
  do {
    playerX = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
    playerY = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
  } while (
    Math.abs(playerX - exitX) + Math.abs(playerY - exitY) <
    Math.max(GRID_WIDTH, GRID_HEIGHT) / 2
  );
  console.log(`Player starts at (${playerX}, ${playerY})`);
  map[playerY][playerX] = 'P';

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
