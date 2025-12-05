import { useDungeonContext } from '../DungeonContext';

export function useMode() {
  const { state } = useDungeonContext();

  return state.mode;
}
