import { useState } from 'react';
import { IoMdArrowBack } from 'react-icons/io';
import { version } from '../../package.json';
import { Button } from './Button';
import { ConfirmNewGame } from './ConfirmNewGame';
import { Debug } from './Debug';
import { WalledFrame } from './WalledFrame';

export type MenuProps = {
  onClose?: () => void;
};

function MainMenu({
  onClose,
  onDebugClick,
  onNewGameClick,
}: {
  onClose?: () => void;
  onDebugClick: () => void;
  onNewGameClick: () => void;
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

      <p className="mt-2 md:mt-4 text-sm hidden md:block">
        Please listen closely as our menu options have recently changed.
      </p>
      <div className="flex flex-col gap-4 mt-4 md:mt-8 max-w-3/4 items-center mx-auto">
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
  const [debugOpen, setDebugOpen] = useState(false);
  const [confirmNewGameOpen, setConfirmNewGameOpen] = useState(false);

  const handleOnNewGameClick = () => setConfirmNewGameOpen(true);
  const handleToggleDebug = () => setDebugOpen(!debugOpen);

  return (
    <WalledFrame className="p-4">
      {debugOpen ? (
        <Debug onClose={handleToggleDebug} />
      ) : confirmNewGameOpen ? (
        <ConfirmNewGame
          onCancel={() => setConfirmNewGameOpen(false)}
          onConfirm={() => {
            setConfirmNewGameOpen(false);
            onClose?.();
          }}
        />
      ) : (
        <MainMenu
          onClose={onClose}
          onDebugClick={handleToggleDebug}
          onNewGameClick={handleOnNewGameClick}
        />
      )}
    </WalledFrame>
  );
}
