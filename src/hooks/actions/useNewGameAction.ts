import { useDungeonContext } from '../../DungeonContext';

export function useNewGame() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'NEW_GAME' });
}
