import { useDungeonContext } from '../DungeonContext';

export function useRoll() {
  const { state } = useDungeonContext();

  return state.roll;
}
