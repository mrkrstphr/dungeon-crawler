import { useDungeonContext } from '../DungeonContext';

export function useBattleResult() {
  const { dispatch } = useDungeonContext();

  return (roll: number) => dispatch({ type: 'BATTLE_RESULT', roll });
}
