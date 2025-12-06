import type { GameState } from '../../types';

export function endBattleHandler(state: GameState): GameState {
  return {
    ...state,
    mode: 'roll',
    messages: ['Click the die to roll.', ...state.messages],
    health:
      state.roll && state.roll % 2 !== 0
        ? state.health - state.roll
        : state.health,
    roll: undefined,
  };
}
