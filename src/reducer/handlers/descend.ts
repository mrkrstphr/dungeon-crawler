import type { GameState } from '../../types';

export function descendHandler(state: GameState): GameState {
  return {
    ...state,
    mode: 'roll',
  };
}
