import { useState } from 'react';
import { IoMdArrowBack } from 'react-icons/io';
import { version } from '../../package.json';
import { useNewGame } from '../hooks/actions/useNewGameAction';
import { Achievements } from './Achievements';
import { Button } from './Button';
import { ConfirmDialog } from './ConfirmDialog';
import { Debug } from './Debug';
import { Settings } from './Settings';
import { WalledFrame } from './WalledFrame';

export type MenuProps = {
  onClose?: () => void;
};

function MainMenu({
  onAchievementsClick,
  onClose,
  onDebugClick,
  onNewGameClick,
  onSettingsClick,
}: {
  onAchievementsClick?: () => void;
  onClose?: () => void;
  onDebugClick: () => void;
  onNewGameClick: () => void;
  onSettingsClick?: () => void;
}) {
  return (
    <>
      <div className="flex items-center gap-2 mb-4">
        <div className="">
          <Button type="button" size="sm" onClick={onClose}>
            <IoMdArrowBack className="size-4" />
          </Button>
        </div>
        <h2 className="flex-1 text-xl text-center">Menu</h2>
        <div className="w-8">{/* spacer */}</div>
      </div>

      <div className="flex flex-col gap-4 mt-4 md:mt-8 max-w-3/4 items-center mx-auto">
        <Button type="button" className="w-full" onClick={onAchievementsClick}>
          Achievements
        </Button>
        <Button type="button" className="w-full" onClick={onSettingsClick}>
          Settings
        </Button>
        <Button type="button" className="w-full" onClick={onNewGameClick}>
          Start New Game
        </Button>
        <Button type="button" className="w-full" disabled>
          How to Play
        </Button>
        <Button type="button" className="w-full" disabled>
          Credits
        </Button>
        <Button type="button" className="w-full" onClick={onDebugClick}>
          Show Debug Info
        </Button>
        <div className="flex-1 justify-self-end mt-4 text-sm text-stone-500 dark:text-stone-400">
          v{version}
        </div>
      </div>
    </>
  );
}

export function Menu({ onClose }: MenuProps) {
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [debugOpen, setDebugOpen] = useState(false);
  const [confirmNewGameOpen, setConfirmNewGameOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const newGame = useNewGame();

  const handleConfirmNewGameClick = () => {
    newGame();
    onClose?.();
  };
  const handleToggleAchievements = () => setAchievementsOpen(!achievementsOpen);
  const handleOnNewGameClick = () => setConfirmNewGameOpen(true);
  const handleToggleDebug = () => setDebugOpen(!debugOpen);
  const handleOnSettingsClick = () => setSettingsOpen(true);

  return achievementsOpen ? (
    <Achievements onClose={handleToggleAchievements} />
  ) : settingsOpen ? (
    <Settings onClose={() => setSettingsOpen(false)} />
  ) : (
    <WalledFrame className="p-4">
      <ConfirmDialog
        title="Start a New Game?"
        message="Are you sure you want to abandon our hero in the depths of the dungeon
        and start a new game? No judgement here."
        onConfirm={handleConfirmNewGameClick}
        onCancel={() => setConfirmNewGameOpen(false)}
        open={confirmNewGameOpen}
      />

      {debugOpen ? (
        <Debug onClose={handleToggleDebug} />
      ) : (
        <MainMenu
          onAchievementsClick={handleToggleAchievements}
          onClose={onClose}
          onDebugClick={handleToggleDebug}
          onNewGameClick={handleOnNewGameClick}
          onSettingsClick={handleOnSettingsClick}
        />
      )}
    </WalledFrame>
  );
}
