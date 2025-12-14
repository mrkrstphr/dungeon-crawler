import { useDungeonContext } from '../../DungeonContext';

export function useBattleResultAction() {
  const { dispatch } = useDungeonContext();

  return (roll: number) => dispatch({ type: 'BATTLE_RESULT', roll });
}
