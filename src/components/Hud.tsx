export function Hud({
  coins,
  health,
  moves,
}: {
  coins: number;
  health: number;
  moves: number;
}) {
  return (
    <div className="mb-3 flex items-center gap-8 justify-center">
      <div className="flex items-center gap-2">
        <div className="">Health:</div>
        <div className="bg-green-700 py-px px-1.5 text-sm rounded-sm">
          {health}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="">Coins:</div>
        <div className="bg-yellow-700 py-px px-1.5 text-sm rounded-sm">
          {coins}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="">Moves:</div>
        <div className="bg-yellow-700 py-px px-1.5 text-sm rounded-sm">
          {moves}
        </div>
      </div>
    </div>
  );
}
