import { useDungeonContext } from '../DungeonContext';

export function useGameState() {
  return useDungeonContext().state;
}
