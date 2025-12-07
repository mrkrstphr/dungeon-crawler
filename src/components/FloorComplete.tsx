import confetti from 'canvas-confetti';
import { useEffect } from 'react';
import { useDescendAction } from '../hooks/useDescendAction';
import { Button } from './Button';
import { Icon } from './Icon';
import { WalledFrame } from './WalledFrame';

export function FloorComplete() {
  const descend = useDescendAction();

  useEffect(() => {
    confetti({
      disableForReducedMotion: true,
      spread: 80,
      ticks: 100,
    });
  }, []);

  return (
    <WalledFrame className="p-4 flex flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-2xl font-bold mb-2">Floor Complete!</h2>

      <Icon type="award" className="size-12" />

      <p>
        You've survived the floor and made it to the exit! Beware what awaits as
        you descend to the next floor...
      </p>

      <Button className="mt-4" onClick={descend}>
        Continue
      </Button>
    </WalledFrame>
  );
}
