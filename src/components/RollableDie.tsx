import { useEffect, useRef, useState } from 'react';
import { getRandomDieValue } from '../lib/getRandomDieValue';
import { Die } from './Die';

export type RollableDieProps = {
  enabled?: boolean;
  instantRoll?: boolean;
  value?: number;
  onValueChange?: (value: number) => void;
};

export function RollableDie({
  enabled,
  instantRoll = false,
  value,
  onValueChange,
}: RollableDieProps) {
  const [isRolling, setIsRolling] = useState(false);
  const [rollValue, setRollValue] = useState<number | null>(null);

  const rollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleOnClick = () => {
    if (!enabled) return;
    if (isRolling) return;

    if (instantRoll) {
      onValueChange?.(getRandomDieValue());
    } else {
      setIsRolling(true);
    }
  };

  useEffect(() => {
    if (isRolling) {
      const roll = () => {
        const newValue = getRandomDieValue();
        setRollValue(newValue);
      };

      const interval = setInterval(roll, 100);

      rollTimeoutRef.current = setTimeout(() => {
        clearInterval(interval);
        onValueChange?.(getRandomDieValue());
        setIsRolling(false);
      }, 2400);

      return () => {
        if (interval) clearInterval(interval);
        if (rollTimeoutRef.current) clearTimeout(rollTimeoutRef.current);
        setIsRolling(false);
      };
    }
  }, [isRolling, onValueChange]);

  const displayValue = isRolling ? rollValue : value;

  const className = enabled
    ? 'dark:hover:bg-stone-900 cursor-pointer'
    : 'cursor-default';

  return (
    <Die
      className={className}
      value={displayValue ?? 3}
      onClick={handleOnClick}
    />
  );
}
