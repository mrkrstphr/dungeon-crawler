import { useNewGame } from '../hooks/actions/useNewGameAction';
import { Button } from './Button';
import { Icon } from './Icon';
import { WalledFrame } from './WalledFrame';

export function GameOver() {
  const newGame = useNewGame();

  return (
    <WalledFrame className="flex flex-col items-center justify-center gap-4 p-4 text-center">
      <h2 className="text-2xl font-bold mb-2">Game Over</h2>

      <Icon type="dead" className="size-12" />

      <p>You've slayed your last monster and collected your last coin.</p>

      <p>Your remains will stay in the dungeon to spook future explorers.</p>

      <Button type="button" className="mt-4" onClick={newGame}>
        New Game
      </Button>
    </WalledFrame>
  );
}
