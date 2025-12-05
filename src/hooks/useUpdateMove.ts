import { useDungeonContext } from '../DungeonContext';

export function useUpdateMove() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'UPDATE_MOVE' });
}
