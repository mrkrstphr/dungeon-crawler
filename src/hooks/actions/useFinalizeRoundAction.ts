import { useDungeonContext } from '../../DungeonContext';

export function useFinalizeRound() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'FINALIZE_ROUND' });
}
