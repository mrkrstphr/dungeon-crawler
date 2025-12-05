import { head } from 'ramda';
import { useState } from 'react';
import { BattleMode } from './components/BattleMode';
import { Debug } from './components/Debug';
import { GameMap } from './components/GameMap';
import { Hud } from './components/Hud';
import { Icon } from './components/Icon';
import { Messages } from './components/Messages';
import { RollableDie } from './components/RollingDie';
import { TreasureMode } from './components/TreasureMode';
import { useGameState } from './hooks/useGameState';
import { useMoveAdvancer } from './hooks/useMoveAdvancer';
import { useNewGame } from './hooks/useNewGameAction';
import { useRollDie } from './hooks/useRollDieAction';

const battleModes = ['battle', 'battleResult'];
const treasureModes = ['treasure', 'treasureResult'];

function App() {
  const [messagesOpen, setMessagesOpen] = useState(false);
  const gameState = useGameState();
  const newGame = useNewGame();
  const rollDie = useRollDie();

  useMoveAdvancer();

  return (
    <div className="p-3 text-center">
      {messagesOpen && (
        <Messages
          open
          messages={gameState.messages}
          onClose={() => setMessagesOpen(false)}
        />
      )}

      <div className="flex items-center gap-6 justify-center mb-3">
        <h1 className="text-2xl">Dungeon Crawler</h1>
        <button type="button">
          <Icon type="menu" className="size-6 text-orange-400" />
        </button>
      </div>

      <div className="mb-3">Floor {gameState.floor}</div>

      <Hud
        coins={gameState.coins}
        health={gameState.health}
        moves={gameState.floorMoves}
      />
      <div className="items-center flex flex-col gap-px mb-8">
        {battleModes.includes(gameState.mode) ? (
          <BattleMode />
        ) : treasureModes.includes(gameState.mode) ? (
          <TreasureMode />
        ) : (
          <>
            <GameMap className="mb-4" map={gameState.map} />
            <div className="mb-4 text-sm text-stone-500 dark:text-stone-400 flex items-center gap-2 justify-center">
              <span>{head(gameState.messages)}</span>
              {gameState.messages.length > 1 && (
                <>
                  <Icon
                    type="warning"
                    onClick={() => setMessagesOpen(true)}
                    className="text-orange-500 cursor-pointer"
                  />
                </>
              )}
            </div>

            <div className="flex flex-col gap-3 items-center justify-center">
              <RollableDie
                enabled={gameState.mode === 'roll'}
                value={gameState.roll ?? 1}
                onValueChange={(roll) => {
                  rollDie(roll);
                }}
              />
            </div>
          </>
        )}

        <div className="flex flex-col gap-3 items-center justify-center">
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

      <Debug />
    </div>
  );
}

export default App;
