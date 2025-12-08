import type { Settings } from '../types';
import { useGameState } from './useGameState';

export function useSettings(): Settings {
  return useGameState().settings;
}
