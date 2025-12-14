import { describe, expect, it } from 'vitest';
import type { GameState } from '../types';
import { awardAchievements } from './awardAchievements';

const minimalState = {
  mode: 'roll',
  floor: 0,
  achievementsEarned: [],
  recentAchievements: [],
  gameStats: {
    lifetimeCoins: 0,
    lifetimeMonstersDefeated: 0,
    lifetimeHitsTaken: 0,
    floors100percent: 0,
    floorsNoDamage: 0,
    numberOfRolls: 0,
    numberOfMoves: 0,
  },
} as unknown as GameState;

describe('awardAchievements', () => {
  it('should award no achievements when no achievements are earned', () => {
    expect(awardAchievements(minimalState)).toEqual([]);
  });

  it('should clear recent achievements when no new achievements are earned', () => {
    const state: GameState = {
      ...minimalState,
      achievementsEarned: ['FS'],
      recentAchievements: ['FS'],
    };
    expect(awardAchievements(state)).toEqual([]);
  });

  describe('floors', () => {
    it('should award floor based achievements', () => {
      const state: GameState = {
        ...minimalState,
        floor: 1,
      };
      expect(awardAchievements(state)).toEqual(['FS']);
    });

    it('should not award more than one of the same floor achievement', () => {
      const state: GameState = {
        ...minimalState,
        floor: 5,
        achievementsEarned: ['FS'],
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should retroactively award floor achievements', () => {
      const state: GameState = {
        ...minimalState,
        floor: 5,
      };
      expect(awardAchievements(state)).toEqual(['FS']);
    });
  });

  describe('coins', () => {
    it('should not award coin based achievements when below threshold', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeCoins: 98,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should award coin based achievements', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeCoins: 100,
        },
      };
      expect(awardAchievements(state)).toEqual(['TH1']);
    });

    it('should award coin based achievements retroactively or above limit', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeCoins: 104,
        },
      };
      expect(awardAchievements(state)).toEqual(['TH1']);
    });

    it('should not award more than one of the same coin achievement', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeCoins: 110,
        },
        achievementsEarned: ['TH1'],
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should not award coin based achievements when the data is not in state', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          // @ts-expect-error testing missing data
          lifetimeCoins: undefined,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });
  });

  describe('monsters', () => {
    it('should not award monster based achievements below the threshold', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeMonstersDefeated: 8,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should award monster based achievements', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeMonstersDefeated: 10,
        },
      };
      expect(awardAchievements(state)).toEqual(['MS1']);
    });

    it('should award monster based achievements retroactively or above limit', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeMonstersDefeated: 12,
        },
      };
      expect(awardAchievements(state)).toEqual(['MS1']);
    });

    it('should not award more than one of the same monster achievements', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          lifetimeMonstersDefeated: 12,
        },
        achievementsEarned: ['MS1'],
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should not award monster based achievements when the data is not in state', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          // @ts-expect-error testing missing data
          lifetimeMonstersDefeated: undefined,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });
  });

  describe('no damage', () => {
    it('should not award no damage achievements below the threshold', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floorsNoDamage: 0,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should award no damage achievements', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floorsNoDamage: 1,
        },
      };
      expect(awardAchievements(state)).toEqual(['INV1']);
    });

    it('should award no damage achievements retroactively or above limit', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floorsNoDamage: 3,
        },
      };
      expect(awardAchievements(state)).toEqual(['INV1']);
    });

    it('should not award more than one of the same no damage achievement', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floorsNoDamage: 3,
        },
        achievementsEarned: ['INV1'],
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should not award no damage achievements when the data is not in state', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          // @ts-expect-error testing missing data
          floorsNoDamage: undefined,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });
  });

  describe('100 percent', () => {
    it('should not award 100 percent achievements below the threshold', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floors100percent: 0,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should award 100 percent achievements', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floors100percent: 1,
        },
      };
      expect(awardAchievements(state)).toEqual(['PERF1']);
    });

    it('should award 100 percent achievements retroactively or above limit', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floors100percent: 4,
        },
      };
      expect(awardAchievements(state)).toEqual(['PERF1']);
    });

    it('should not award more than one of the same 100 percent achievement', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          floors100percent: 4,
        },
        achievementsEarned: ['PERF1'],
      };
      expect(awardAchievements(state)).toEqual([]);
    });

    it('should not award not 100 percent achievements when the data is not in state', () => {
      const state: GameState = {
        ...minimalState,
        gameStats: {
          ...minimalState.gameStats,
          // @ts-expect-error testing missing data
          floors100percent: undefined,
        },
      };
      expect(awardAchievements(state)).toEqual([]);
    });
  });
});
