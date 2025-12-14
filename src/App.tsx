import { head } from 'ramda';
import { useState } from 'react';
import { BattleMode } from './components/BattleMode';
import { Button } from './components/Button';
import { FloorComplete } from './components/FloorComplete';
import { GameMap } from './components/GameMap';
import { GameOver } from './components/GameOver';
import { Hud } from './components/Hud';
import { Icon } from './components/Icon';
import { InventoryBar } from './components/InventoryBar';
import { Menu } from './components/Menu';
import { Messages } from './components/Messages';
import { RollableDie } from './components/RollableDie';
import { TreasureMode } from './components/TreasureMode';
import { useRollDie } from './hooks/actions/useRollDieAction';
import { useGameState } from './hooks/useGameState';
import { useMoveAdvancer } from './hooks/useMoveAdvancer';

const battleModes = ['battle', 'battleResult'];
const treasureModes = ['treasure', 'treasureResult'];

function App() {
  const [messagesOpen, setMessagesOpen] = useState(false);
  const gameState = useGameState();
  const rollDie = useRollDie();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenuOpen = () => {
    setMenuOpen(!menuOpen);
    if (messagesOpen) setMessagesOpen(false);
  };
  const toggleMessagesOpen = () => {
    setMessagesOpen(!messagesOpen);
    if (menuOpen) setMenuOpen(false);
  };

  useMoveAdvancer();

  return (
    <div className="text-center w-84 md:w-100 max-w-84 md:max-w-100 mx-auto">
      <div className="flex items-center gap-6 justify-center my-4 w-full">
        <Button type="button" size="sm" onClick={toggleMessagesOpen}>
          <Icon type="messages" className="size-6" />
        </Button>
        <h1 className="text-2xl flex-1">Dungeon Crawler</h1>
        <Button type="button" size="sm" onClick={toggleMenuOpen}>
          <Icon type="menu" className="size-6" />
        </Button>
      </div>

      <Hud />

      <div className="items-center flex flex-col gap-px mb-8">
        {menuOpen ? (
          <Menu onClose={toggleMenuOpen} />
        ) : messagesOpen ? (
          <Messages onClose={toggleMessagesOpen} />
        ) : gameState.mode === 'gameOver' ? (
          <GameOver />
        ) : gameState.mode === 'floorComplete' ? (
          <FloorComplete />
        ) : battleModes.includes(gameState.mode) ? (
          <BattleMode />
        ) : treasureModes.includes(gameState.mode) ? (
          <TreasureMode />
        ) : (
          <>
            <GameMap
              className="mb-2"
              playerPosition={gameState.currentPosition}
              map={gameState.map}
            />

            <InventoryBar />

            <div className="mb-4 text-sm text-stone-500 dark:text-stone-400">
              <span>{head(gameState.messages)}</span>
            </div>

            <div className="flex flex-col gap-3 items-center justify-center">
              <RollableDie
                enabled={gameState.mode === 'roll'}
                instantRoll={gameState.settings.instantRoll}
                value={gameState.roll ?? 1}
                onValueChange={(roll) => {
                  rollDie(roll);
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
