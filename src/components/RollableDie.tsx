import { useEffect, useRef, useState } from 'react';
import { getRandomDieValue } from '../lib/getRandomDieValue';
import { Die } from './Die';

export function RollableDie({
  enabled,
  value,
  onValueChange,
}: {
  enabled?: boolean;
  value?: number;
  onValueChange?: (value: number) => void;
}) {
  const [isRolling, setIsRolling] = useState(false);
  const [rollValue, setRollValue] = useState<number | null>(null);

  const rollTimeoutRef = useRef<number | null>(null);

  const handleOnClick = () =>
    enabled && !isRolling ? setIsRolling(true) : null;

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
