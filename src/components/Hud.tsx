import { useGameState } from '../hooks/useGameState';

export function Hud() {
  const {
    coins,
    floor,
    floorStats: { numberOfMoves: moves },
    health,
  } = useGameState();

  const healthPercent = (health / 20) * 100;

  const barColor =
    healthPercent > 70
      ? 'bg-green-500'
      : healthPercent > 40
      ? 'bg-yellow-500'
      : 'bg-red-500';

  return (
    <>
      <div className="mb-2 flex flex-col gap-2">
        <div className="flex-1 flex items-center gap-2">
          <div className="flex-1 text-sm text-left">
            Health: <span className="font-bold">{health}</span>
          </div>
          <div className="flex-1 text-sm text-center">
            Coins: <span className="font-bold">{coins}</span>
          </div>
          <div className="flex-1 text-sm text-right">
            Moves: <span className="font-bold">{moves}</span>
          </div>
        </div>
        <div className="border border-stone-500 h-3 w-full p-0.5">
          <div
            className={`${barColor} h-full`}
            style={{ width: `${healthPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="text-sm mb-2 relative flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-stone-500"></div>
        </div>
        <span className="relative bg-white dark:bg-stone-950 px-2">
          Floor {floor}
        </span>
      </div>
    </>
  );
}
