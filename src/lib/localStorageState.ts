import type { Achievement, Settings } from '../types';

export function fetchSettings(): Settings | undefined {
  const storedSettings = localStorage.getItem('gameSettings');
  return storedSettings ? JSON.parse(storedSettings) : undefined;
}

export function fetchAchievements(): Achievement['id'][] | undefined {
  const storedAchievements = localStorage.getItem('earnedAchievements');
  return storedAchievements ? JSON.parse(storedAchievements) : undefined;
}
