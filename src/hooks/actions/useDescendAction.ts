import { useDungeonContext } from '../../DungeonContext';

export function useDescendAction() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'DESCEND' });
}
