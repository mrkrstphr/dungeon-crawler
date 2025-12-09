import { describe, expect, it } from 'vitest';
import type { Settings } from '../../types';
import { newGameHandler } from './newGame';

describe('newGameHandler', () => {
  it('should return a new game state', () => {
    const game = newGameHandler();

    expect(game).not.toBeUndefined();
    expect(game.mode).toBe('roll');
  });

  it('should respect the settings stored in localStorage', () => {
    localStorage.setItem(
      'gameSettings',
      JSON.stringify({ instantRoll: true, moveAnyDirection: true } as Settings),
    );

    const game = newGameHandler();

    expect(game.settings.instantRoll).toBe(true);
    expect(game.settings.moveAnyDirection).toBe(true);
  });
});
