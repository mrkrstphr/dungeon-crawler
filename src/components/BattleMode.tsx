import { useState } from 'react';
import { Icon } from './Icon';
import { RollableDie } from './RollingDie';
import { WalledFrame } from './WalledFrame';

export function BattleMode({
  result,
  onBattleResult,
  onContinue,
}: {
  result: number | null;
  onBattleResult: (roll: number) => void;
  onContinue: () => void;
}) {
  const [rolledValue, setRolledValue] = useState<number | null>(result);
  return (
    <WalledFrame className="p-4">
      <h2 className="text-xl">FIGHT! FIGHT! FIGHT!</h2>
      <p className="mt-4 md:mt-8">You encountered a monster!</p>
      <p>Prepare for battle!</p>

      <div className="flex items-center justify-center gap-4 mt-8 md:mt-12">
        <Icon type="player" className="text-3xl" />
        <span>vs</span>
        <Icon type="monster" className="text-3xl" />
      </div>

      <div className="mt-4 md:mt-8">
        {rolledValue
          ? `You rolled a ${rolledValue}!`
          : `Roll the die to attack!`}
      </div>

      {!rolledValue && (
        <>
          <div className="flex justify-center mt-4 md:mt-8">
            <RollableDie
              value={rolledValue ?? 3}
              enabled
              onValueChange={(value) => {
                setRolledValue(value);
                onBattleResult(value);
              }}
            />
          </div>
          <div className="mt-4 md:mt-8">
            If the number you roll is odd, you take that amount of damage. If
            it's even, you've slain the beast without taking damage.
          </div>
        </>
      )}

      {rolledValue && (
        <div className="text-center mt-4 md:mt-8">
          <p className="mb-4 md:mb-8">
            {rolledValue % 2 === 0
              ? "You've slain the beast without taking damage."
              : `You take ${rolledValue} damage, but the beast is vanquished.`}
          </p>
          <button
            onClick={onContinue}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Continue
          </button>
        </div>
      )}
    </WalledFrame>
  );
}
