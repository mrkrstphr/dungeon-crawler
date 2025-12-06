import type { GameAction } from '../../DungeonContext';
import type { GameState } from '../../types';

type NewGameHandler = Extract<GameAction, { type: 'NEW_GAME' }>;

export function newGameHandler(
  _: GameState,
  action: NewGameHandler,
): GameState {
  // TODO: do we want to do this, or just build the state here?
  return action.state;
}
