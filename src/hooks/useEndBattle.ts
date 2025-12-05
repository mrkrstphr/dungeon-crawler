import { useDungeonContext } from '../DungeonContext';

export function useEndBattle() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'END_BATTLE' });
}
