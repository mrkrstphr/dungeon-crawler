import { useState } from 'react';
import { useCollectTreasureAction } from '../hooks/actions/useCollectTreasureAction';
import { useTreasureResultAction } from '../hooks/actions/useTreasureResultAction';
import { useMode } from '../hooks/useMode';
import { useRoll } from '../hooks/useRoll';
import { useSettings } from '../hooks/useSettings';
import { treasureRollPrize } from '../lib/treasureRollPrize';
import { Icon } from './Icon';
import { RollableDie } from './RollableDie';
import { WalledFrame } from './WalledFrame';

export function TreasureMode() {
  const { instantRoll } = useSettings();
  const mode = useMode();
  const result = useRoll();
  const [rolledValue, setRolledValue] = useState<number | undefined>(
    mode === 'treasureResult' ? result : undefined,
  );
  const collectTreasure = useCollectTreasureAction();
  const treasureResult = useTreasureResultAction();

  return (
    <WalledFrame className="p-4 text-center">
      <h2 className="text-xl">You Found a Treasure Box!</h2>
      <p className="mt-4 md:mt-8">A world of opportunities await you...</p>
      <div className="mt-4 md:mt-8 flex justify-center">
        <Icon type="treasure" className="text-6xl" />
      </div>

      {mode === 'treasure' && (
        <>
          <div className="mt-4 md:mt-8">
            Your roll determines how many coins you get, plus a chance for an
            even better prize!
          </div>
          <div className="flex justify-center mt-4 md:mt-8">
            <RollableDie
              enabled
              instantRoll={instantRoll}
              value={rolledValue ?? 3}
              onValueChange={(value) => {
                setRolledValue(value);
                treasureResult(value);
              }}
            />
          </div>
        </>
      )}

      {mode === 'treasureResult' && rolledValue && (
        <div className="text-center mt-4 md:mt-8">
          <p className="mb-4 md:mb-8">
            {mode === 'treasureResult' && rolledValue
              ? `You rolled a ${rolledValue}, you receive ${treasureRollPrize(
                  rolledValue,
                )} coins!`
              : `Roll the die to open the box and claim your prize!`}
          </p>
          <button
            onClick={collectTreasure}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Continue
          </button>
        </div>
      )}
    </WalledFrame>
  );
}
