import { useNewGame } from '../hooks/useNewGameAction';
import { Button } from './Button';
import { Icon } from './Icon';

export function ConfirmNewGame({
  onCancel,
  onConfirm,
}: {
  onCancel?: () => void;
  onConfirm?: () => void;
}) {
  const newGame = useNewGame();

  const handleOnNewGameClick = () => {
    newGame();
    onConfirm?.();
  };

  return (
    <div className="h-103 flex flex-col items-center justify-center gap-4">
      <Icon type="confirm" className="text-indigo-500 size-16" />

      <p>
        Are you sure you want to abandon our hero in the depths of the dungeon
        and start a new game? No judgement here.
      </p>

      <div className="flex items-center justify-center gap-2 mt-8 mx-8">
        <Button type="button" className="w-full" onClick={handleOnNewGameClick}>
          Yes
        </Button>
        <Button type="button" className="w-full" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
