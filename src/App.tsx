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

const battleModes   = ['battle', 'battleResult'];
const treasureModes = ['treasure', 'treasureResult'];

function App() {
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const gameState = useGameState();
  const rollDie   = useRollDie();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (messagesOpen) setMessagesOpen(false);
  };
  const toggleMessages = () => {
    setMessagesOpen(!messagesOpen);
    if (menuOpen) setMenuOpen(false);
  };

  useMoveAdvancer();

  const isOverlay =
    menuOpen ||
    messagesOpen ||
    gameState.mode === 'gameOver' ||
    gameState.mode === 'floorComplete' ||
    battleModes.includes(gameState.mode) ||
    treasureModes.includes(gameState.mode);

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-stone-950 text-stone-100">

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <header className="flex items-center gap-4 px-4 py-2 bg-stone-900 border-b border-stone-800 shrink-0 z-10">
        <Button type="button" size="sm" onClick={toggleMessages}>
          <Icon type="messages" className="size-5" />
        </Button>
        <h1 className="text-lg font-bold tracking-widest uppercase flex-1 text-center">
          Dungeon Crawler
        </h1>
        <Button type="button" size="sm" onClick={toggleMenu}>
          <Icon type="menu" className="size-5" />
        </Button>
      </header>

      {/* ── HUD strip ───────────────────────────────────────────────────── */}
      <div className="shrink-0 px-4 py-1 bg-stone-900/80 border-b border-stone-800">
        <Hud />
      </div>

      {/* ── Main content area ───────────────────────────────────────────── */}
      <main className="flex-1 relative overflow-hidden">

        {/* Map always rendered underneath */}
        <GameMap
          map={gameState.map}
          playerPosition={gameState.currentPosition}
        />

        {/* Overlay panels */}
        {isOverlay && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 z-20">
            <div className="w-full max-w-md px-4">
              {menuOpen ? (
                <Menu onClose={toggleMenu} />
              ) : messagesOpen ? (
                <Messages onClose={toggleMessages} />
              ) : gameState.mode === 'gameOver' ? (
                <GameOver />
              ) : gameState.mode === 'floorComplete' ? (
                <FloorComplete />
              ) : battleModes.includes(gameState.mode) ? (
                <BattleMode />
              ) : (
                <TreasureMode />
              )}
            </div>
          </div>
        )}
      </main>

      {/* ── Bottom action bar ───────────────────────────────────────────── */}
      {!isOverlay && (
        <footer className="shrink-0 flex flex-col items-center gap-2 px-4 py-3 bg-stone-900 border-t border-stone-800 z-10">
          <InventoryBar />

          <div className="text-xs text-stone-500 min-h-4">
            <span>{head(gameState.messages)}</span>
          </div>

          <RollableDie
            enabled={gameState.mode === 'roll'}
            instantRoll={gameState.settings.instantRoll}
            value={gameState.roll ?? 1}
            onValueChange={(roll) => rollDie(roll)}
          />
        </footer>
      )}
    </div>
  );
}

export default App;
