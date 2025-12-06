import { omit } from 'ramda';
import { IoMdArrowBack } from 'react-icons/io';
import { useGameState } from '../hooks/useGameState';
import { Button } from './Button';

export function Debug({ onClose }: { onClose?: () => void }) {
  const gameState = useGameState();

  return (
    <div className="h-103">
      <div className="flex items-center gap-2 mb-4">
        <div className="">
          <Button type="button" size="sm" onClick={onClose}>
            <IoMdArrowBack className="size-4" />
          </Button>
        </div>
        <h2 className="flex-1 text-xl text-center">Debug Info</h2>
        <div className="w-8">{/* spacer */}</div>
      </div>

      <div className="text-left h-96 overflow-auto border-t border-stone-300 dark:border-stone-700 pt-4">
        <pre className="text-sm">
          {JSON.stringify(
            omit(['map', 'messages', 'positions'], gameState),
            null,
            2,
          )}
        </pre>
      </div>
    </div>
  );
}
