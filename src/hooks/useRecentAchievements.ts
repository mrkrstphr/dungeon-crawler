import { availableAchievements } from '../state';
import type { Achievement } from '../types';
import { useGameState } from './useGameState';

export function useRecentAchievements(): Achievement[] {
  return (useGameState().recentAchievements ?? [])
    .map((id) =>
      availableAchievements.find(
        (achievement: Achievement) => achievement.id === id,
      ),
    )
    .filter(Boolean) as Achievement[];
}
