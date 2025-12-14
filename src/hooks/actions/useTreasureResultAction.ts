import { useDungeonContext } from '../../DungeonContext';

export function useTreasureResultAction() {
  const { dispatch } = useDungeonContext();

  return (roll: number) => dispatch({ type: 'TREASURE_RESULT', roll });
}
