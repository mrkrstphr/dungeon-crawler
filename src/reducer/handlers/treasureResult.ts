import type { GameAction } from '../../DungeonContext';
import { treasureRollPrize } from '../../lib/treasureRollPrize';
import type { GameState } from '../../types';

type TreasureResultAction = Extract<GameAction, { type: 'TREASURE_RESULT' }>;

export function treasureResultHandler(
  state: GameState,
  { roll }: TreasureResultAction,
): GameState {
  return {
    ...state,
    mode: 'treasureResult',
    roll,
    messages: [
      `You opened the treasure chest and rolled a ${roll}, gaining ${treasureRollPrize(
        roll,
      )} coins!`,
      ...state.messages,
    ],
  };
}
