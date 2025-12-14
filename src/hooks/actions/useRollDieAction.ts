import { useDungeonContext } from '../../DungeonContext';

export function useRollDie() {
  const { dispatch } = useDungeonContext();

  return (value: number) => dispatch({ type: 'ROLL_DIE', value });
}
