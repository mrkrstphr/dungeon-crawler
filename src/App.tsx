import { useState } from 'react';
import { FaRegHeart, FaSpaghettiMonsterFlying } from 'react-icons/fa6';
import { GiSpiderWeb } from 'react-icons/gi';
import { LuSword } from 'react-icons/lu';
import { PiCoinLight, PiStairs, PiTreasureChestThin } from 'react-icons/pi';
import { GRID_HEIGHT, GRID_WIDTH } from './constants';
import { generateMap } from './lib/generateMap';

function App() {
  const [map, setMap] = useState(generateMap(GRID_WIDTH, GRID_HEIGHT));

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
        onClick={() => setMap(generateMap(GRID_WIDTH, GRID_HEIGHT))}
      >
        Generate New Map
      </button>
    </div>
  );
}

export default App;
