import { omit } from 'ramda';
import { useEffect, useState } from 'react';
import { FaRegHeart, FaSpaghettiMonsterFlying } from 'react-icons/fa6';
import { GiSpiderWeb } from 'react-icons/gi';
import { LuSword } from 'react-icons/lu';
import { PiCoinLight, PiStairs, PiTreasureChestThin } from 'react-icons/pi';
import { RollingDie } from './components/RollingDie';
import { useDungeon } from './hooks/useDungeon';
import { computeAllowedMoves } from './lib/computeAllowedMoves';
import type { Map } from './types';

function GameMap({
  map,
  allowedMoves,
  onSelect,
}: {
  map: Map;
  allowedMoves?: Set<string>;
  onSelect?: (x: number, y: number) => void;
}) {
  return (
    <div>
      {map.map((row, y) => (
        <div key={y} className="flex items-center gap-px">
          {row.map((cell, x) => (
            <div
              key={x}
              onClick={onSelect ? () => onSelect(x, y) : undefined}
              className={`flex items-center justify-center size-6 border border-stone-300 dark:border-stone-800 rounded-sm ${
                cell === '1'
                  ? 'bg-stone-200 dark:bg-stone-700'
                  : cell === '2'
                  ? 'bg-stone-300 dark:bg-stone-600'
                  : allowedMoves && allowedMoves.has(`${x},${y}`)
                  ? 'bg-blue-300/40 cursor-pointer'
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
  );
}

function App() {
  const { gameState, newGame, rollDie, startMove, updateMove } = useDungeon();
  const [isRolling, setIsRolling] = useState(false);

  useEffect(() => {
    let movementInterval: number | null = null;

    if (gameState.mode === 'moving') {
      movementInterval = setInterval(() => {
        updateMove();
      }, 600);
    }

    return () => {
      if (movementInterval) clearTimeout(movementInterval);
    };
  }, [gameState.mode, updateMove]);

  const url = new URL(window.location.href);
  const debugMode = url.searchParams.get('debug') !== null;

  return (
    <div className="p-3 text-center">
      <h1 className="text-2xl mb-3">Paper Dungeon Crawler</h1>
      <div className="mb-3">Level {gameState.level}</div>
      <div className="mb-3 flex items-center gap-8 justify-center">
        <div className="flex items-center gap-2">
          <div className="">Health:</div>
          <div className="bg-green-700 py-px px-1.5 text-sm rounded-sm">
            {gameState.health}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="">Coins:</div>
          <div className="bg-yellow-700 py-px px-1.5 text-sm rounded-sm">
            {gameState.coins}
          </div>
        </div>
      </div>
      <div className="items-center flex flex-col gap-px mb-8">
        <GameMap
          map={gameState.map}
          allowedMoves={
            gameState.mode === 'selectMove' && gameState.roll
              ? computeAllowedMoves(gameState.map, gameState.roll)
              : undefined
          }
          onSelect={
            gameState.mode === 'selectMove' && gameState.roll
              ? (x, y) => {
                  const allowed = computeAllowedMoves(
                    gameState.map,
                    gameState.roll!,
                  );
                  if (allowed.has(`${x},${y}`)) {
                    startMove(x, y);
                  }
                }
              : undefined
          }
        />
      </div>

      <div className="flex flex-col gap-3 items-center justify-center">
        <RollingDie
          enabled={gameState.mode === 'roll'}
          isRolling={isRolling}
          value={gameState.roll ?? 1}
          onClick={() => {
            if (!isRolling) setIsRolling(true);
          }}
          onValueChange={(roll) => {
            rollDie(roll);
            setIsRolling(false);
          }}
        />
        {gameState.mode === 'selectMove' && gameState.roll && (
          <div>
            You rolled a {gameState.roll}! You can move{' '}
            {gameState.roll % 2 === 0 ? 'orthogonally' : 'diagonally'}.
          </div>
        )}
        {gameState.mode === 'roll' && <div>Click the die to roll!</div>}
        <div className="mt-8">
          <button
            className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => newGame()}
          >
            New Game
          </button>
        </div>
      </div>

      {debugMode && (
        <div className="mt-6 p-3  mx-auto my-8 border border-stone-400 dark:border-stone-700 rounded bg-stone-100 dark:bg-stone-900 text-left text-sm max-w-2/3">
          <div className="flex items-center gap-2">
            <h2 className="flex-1 text-lg mb-2">Debug Info</h2>
          </div>
          <pre>
            {JSON.stringify(
              { isRolling, ...omit(['map'], gameState) },
              null,
              2,
            )}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;
