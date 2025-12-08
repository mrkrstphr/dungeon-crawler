import type { FloorStats } from '../types';
import { useGameState } from './useGameState';

export function useFloorStats(): FloorStats {
  return useGameState().floorStats;
}
