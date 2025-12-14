import { useDungeonContext } from '../../DungeonContext';

export function useEndBattleAction() {
  const { dispatch } = useDungeonContext();

  return () => dispatch({ type: 'END_BATTLE' });
}
