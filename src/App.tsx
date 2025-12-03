import { head, omit } from 'ramda';
import { useEffect, useState } from 'react';
import { FaRegHeart, FaSpaghettiMonsterFlying } from 'react-icons/fa6';
import { GiSpiderWeb } from 'react-icons/gi';
import { LuMessageSquareWarning, LuSword } from 'react-icons/lu';
import { PiCoinLight, PiStairs, PiTreasureChestThin } from 'react-icons/pi';
import { Hud } from './components/Hud';
import { Messages } from './components/Messages';
import { RollingDie } from './components/RollingDie';
import { useDungeon } from './hooks/useDungeon';
import { computeAllowedMoves } from './lib/computeAllowedMoves';
import type { Map } from './types';

function GameMap({
  className,
  map,
  allowedMoves,
  onSelect,
}: {
  className?: string;
  map: Map;
  allowedMoves?: Set<string>;
  onSelect?: (x: number, y: number) => void;
}) {
  return (
    <div className={className}>
      {map.map((row, y) => (
        <div key={y} className="flex items-center gap-px">
          {row.map((cell, x) => (
            <div
              key={x}
              onClick={onSelect ? () => onSelect(x, y) : undefined}
              className={`flex items-center justify-center size-5 md:size-6 border border-stone-300 dark:border-stone-800 rounded-sm ${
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
                <PiStairs className="size-3 md:size-4 fill-black dark:fill-white" />
              )}
              {cell === 'P' && (
                <LuSword className="size-3 md:size-4 fill-black dark:fill-white" />
              )}
              {cell === 'M' && (
                <FaSpaghettiMonsterFlying className="size-3 md:size-4 fill-black dark:fill-white" />
              )}
              {cell === 'H' && (
                <FaRegHeart className="size-3 md:size-4 fill-black dark:fill-white" />
              )}
              {cell === 'C' && (
                <PiCoinLight className="size-3 md:size-4 fill-black dark:fill-white" />
              )}
              {cell === 'T' && (
                <PiTreasureChestThin className="size-3 md:size-4 fill-black dark:fill-white" />
              )}
              {cell === 'W' && (
                <GiSpiderWeb className="size-3 md:size-4 fill-black dark:fill-white" />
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
  const [messagesOpen, setMessagesOpen] = useState(false);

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
      {messagesOpen && (
        <Messages
          open
          messages={gameState.messages}
          onClose={() => setMessagesOpen(false)}
        />
      )}

      <h1 className="text-2xl mb-3">Dungeon Crawler</h1>
      <div className="mb-3">Floor {gameState.floor}</div>
      <Hud
        coins={gameState.coins}
        health={gameState.health}
        moves={gameState.floorMoves}
      />
      <div className="items-center flex flex-col gap-px mb-8">
        <GameMap
          className="mb-4"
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

        <div className="mb-4 text-sm text-stone-500 dark:text-stone-400 flex items-center gap-2 justify-center">
          <span>{head(gameState.messages)}</span>
          {gameState.messages.length > 1 && (
            <>
              <LuMessageSquareWarning
                onClick={() => setMessagesOpen(true)}
                className="text-orange-500 cursor-pointer"
              />
            </>
          )}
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

          <div className="mt-8">
            <button
              className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={() => {
                if (confirm('Are you sure you want to start a new game?')) {
                  newGame();
                }
              }}
            >
              New Game
            </button>
          </div>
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
