import { useDungeonContext } from '../../DungeonContext';

export function useUpdateMoveAction() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'UPDATE_MOVE' });
}
