import { treasureRollPrize } from '../../lib/treasureRollPrize';
import type { GameState } from '../../types';

export function collectTreasureHandler(state: GameState): GameState {
  return {
    ...state,
    mode: 'roll',
    coins: state.coins + (state.roll ? treasureRollPrize(state.roll) : 0),
    messages: ['Click the die to roll.', ...state.messages],
    roll: undefined,
    floorStats: {
      ...state.floorStats,
      treasuresOpened: state.floorStats.treasuresOpened + 1,
    },
  };
}
