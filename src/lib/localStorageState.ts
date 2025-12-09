import type { Settings } from '../types';

export function fetchSettings(): Settings | undefined {
  const storedSettings = localStorage.getItem('gameSettings');
  return storedSettings ? JSON.parse(storedSettings) : undefined;
}
