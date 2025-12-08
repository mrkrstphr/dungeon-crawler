import type { GameState } from '../../types';

export function endBattleHandler(state: GameState): GameState {
  return {
    ...state,
    mode: 'roll',
    messages: ['Click the die to roll.', ...state.messages],
    roll: undefined,
  };
}
