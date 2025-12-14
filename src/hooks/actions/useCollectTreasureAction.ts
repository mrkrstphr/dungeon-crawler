import { useDungeonContext } from '../../DungeonContext';

export function useCollectTreasureAction() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'COLLECT_TREASURE' });
}
