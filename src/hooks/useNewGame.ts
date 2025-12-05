import { useDungeonContext } from '../DungeonContext';
import { createNewGame } from '../state';

export function useNewGame() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'NEW_GAME', state: createNewGame() });
}
