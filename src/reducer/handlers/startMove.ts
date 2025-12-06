import type { GameAction } from '../../DungeonContext';
import type { GameState } from '../../types';

type StartMoveAction = Extract<GameAction, { type: 'START_MOVE' }>;

export function startMoveHandler(
  state: GameState,
  action: StartMoveAction,
): GameState {
  return { ...state, mode: 'moving', moveTo: [action.x, action.y] };
}
