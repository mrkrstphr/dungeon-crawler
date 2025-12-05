import { useMode } from '../hooks/useMode';
import { useRoll } from '../hooks/useRoll';
import { useStartMoveAction } from '../hooks/useStartMoveAction';
import { computeAllowedMoves } from '../lib/computeAllowedMoves';
import type { Map } from '../types';
import { Icon } from './Icon';

const iconClasses = 'size-3 md:size-4';

export function GameMap({ className, map }: { className?: string; map: Map }) {
  const mode = useMode();
  const roll = useRoll();
  const startMove = useStartMoveAction();

  const allowedMoves =
    mode === 'selectMove' && roll ? computeAllowedMoves(map, roll) : undefined;

  const handleCellSelect = (x: number, y: number) => () => {
    if (mode !== 'selectMove' || !roll) return;

    const allowed = computeAllowedMoves(map, roll);
    if (allowed.has(`${x},${y}`)) {
      startMove(x, y);
    }
  };

  return (
    <div className={className}>
      {map.map((row, y) => (
        <div key={y} className="flex items-center gap-px">
          {row.map((cell, x) => (
            <div
              key={x}
              onClick={handleCellSelect(x, y)}
              className={`flex items-center justify-center size-5 md:size-6 border border-stone-300 dark:border-stone-800 rounded-sm ${
                cell === '1'
                  ? 'bg-stone-200 dark:bg-stone-700'
                  : cell === '2'
                  ? 'bg-stone-300 dark:bg-stone-600'
                  : allowedMoves && allowedMoves.has(`${x},${y}`)
                  ? 'bg-blue-300/40 cursor-pointer'
                  : 'bg-transparent'
              }`}
            >
              {cell === 'X' && <Icon type="stairs" className={iconClasses} />}
              {cell === 'P' && <Icon type="player" className={iconClasses} />}
              {cell === 'M' && <Icon type="monster" className={iconClasses} />}
              {cell === 'H' && <Icon type="heart" className={iconClasses} />}
              {cell === 'C' && <Icon type="coin" className={iconClasses} />}
              {cell === 'T' && <Icon type="treasure" className={iconClasses} />}
              {cell === 'W' && <Icon type="web" className={iconClasses} />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
