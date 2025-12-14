import { useState } from 'react';
import { useBattleResultAction } from '../hooks/actions/useBattleResultAction';
import { useEndBattleAction } from '../hooks/actions/useEndBattleAction';
import { useMode } from '../hooks/useMode';
import { useRoll } from '../hooks/useRoll';
import { useSettings } from '../hooks/useSettings';
import { Icon } from './Icon';
import { RollableDie } from './RollableDie';
import { WalledFrame } from './WalledFrame';

export function BattleMode() {
  const mode = useMode();
  const { instantRoll } = useSettings();
  const result = useRoll();
  const [rolledValue, setRolledValue] = useState<number | undefined>(
    mode === 'battleResult' ? result : undefined,
  );
  const battleResult = useBattleResultAction();
  const endBattle = useEndBattleAction();

  return (
    <WalledFrame className="p-4">
      <h2 className="text-xl">FIGHT! FIGHT! FIGHT!</h2>
      <p className="mt-3 md:mt-6">You encountered a monster!</p>
      <p>Prepare for battle!</p>

      <div className="flex items-center justify-center gap-4 mt-6 md:mt-10">
        <Icon type="player" className="text-3xl" />
        <span>vs</span>
        <Icon type="monster" className="text-3xl" />
      </div>

      <div className="mt-3 md:mt-6">
        {mode === 'battleResult' && rolledValue
          ? `You rolled a ${rolledValue}!`
          : `Roll the die to attack!`}
      </div>

      {mode === 'battle' && (
        <>
          <div className="flex justify-center mt-4 md:mt-8">
            <RollableDie
              enabled
              instantRoll={instantRoll}
              value={rolledValue ?? 3}
              onValueChange={(value) => {
                setRolledValue(value);
                battleResult(value);
              }}
            />
          </div>
          <div className="mt-3 md:mt-6">
            If the number you roll is odd, you take that amount of damage. If
            it's even, you've slain the beast without taking damage.
          </div>
        </>
      )}

      {mode === 'battleResult' && rolledValue && (
        <div className="text-center mt-3 md:mt-6">
          <p className="mb-3 md:mb-6">
            {rolledValue % 2 === 0
              ? "You've slain the beast without taking damage."
              : `You take ${rolledValue} damage, but the beast is vanquished.`}
          </p>
          <button
            onClick={endBattle}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Continue
          </button>
        </div>
      )}
    </WalledFrame>
  );
}
