import { useDungeonContext } from '../DungeonContext';

export function useGameState() {
  const { state } = useDungeonContext();
  return state;
}
