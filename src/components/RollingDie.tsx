import { useEffect, useRef, useState } from 'react';
import { getRandomDieValue } from '../lib/getRandomDieValue';
import { Die } from './Die';

export function RollingDie({
  enabled,
  isRolling,
  value,
  onClick,
  onValueChange,
}: {
  enabled?: boolean;
  isRolling?: boolean;
  value: number;
  onValueChange?: (value: number) => void;
  onClick?: () => void;
}) {
  const [rollValue, setRollValue] = useState<number | null>(null);

  const rollTimeoutRef = useRef<number | null>(null);

  const handleOnClick = () => (enabled ? onClick?.() : null);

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
      }, 2400);

      return () => {
        if (interval) clearInterval(interval);
        if (rollTimeoutRef.current) clearTimeout(rollTimeoutRef.current);
      };
    }
  }, [isRolling, onValueChange]);

  const displayValue = isRolling ? rollValue || 1 : value;

  const className = enabled
    ? 'dark:hover:bg-stone-900 cursor-pointer'
    : 'cursor-default';

  return (
    <Die className={className} value={displayValue} onClick={handleOnClick} />
  );
}
