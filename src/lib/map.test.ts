import { describe, expect, test } from 'vitest';
import type { FloorStats, GameStats } from '../types';
import { calculateGameStats } from './map';

describe('calculateGameStats', () => {
  test('should add rolls from floorStats', () => {
    expect(
      calculateGameStats(
        { numberOfRolls: 10 } as GameStats,
        { numberOfRolls: 8 } as FloorStats,
      ).numberOfRolls,
    ).toEqual(18);

    expect(
      calculateGameStats(
        { numberOfRolls: 0 } as GameStats,
        { numberOfRolls: 4 } as FloorStats,
      ).numberOfRolls,
    ).toEqual(4);
  });

  test('should add moves from floorStats', () => {
    expect(
      calculateGameStats(
        { numberOfMoves: 15 } as GameStats,
        { numberOfMoves: 5 } as FloorStats,
      ).numberOfMoves,
    ).toEqual(20);

    expect(
      calculateGameStats(
        { numberOfMoves: 0 } as GameStats,
        { numberOfMoves: 7 } as FloorStats,
      ).numberOfMoves,
    ).toEqual(7);
  });

  test('should add coins collected from floorStats', () => {
    expect(
      calculateGameStats(
        { lifetimeCoins: 50 } as GameStats,
        { coinsCollected: 25 } as FloorStats,
      ).lifetimeCoins,
    ).toEqual(75);
    expect(
      calculateGameStats(
        { lifetimeCoins: 0 } as GameStats,
        { coinsCollected: 10 } as FloorStats,
      ).lifetimeCoins,
    ).toEqual(10);
  });

  test('should add monsters defeated from floorStats', () => {
    expect(
      calculateGameStats(
        { lifetimeMonstersDefeated: 30 } as GameStats,
        { monstersDefeated: 12 } as FloorStats,
      ).lifetimeMonstersDefeated,
    ).toEqual(42);
    expect(
      calculateGameStats(
        { lifetimeMonstersDefeated: 0 } as GameStats,
        { monstersDefeated: 7 } as FloorStats,
      ).lifetimeMonstersDefeated,
    ).toEqual(7);
  });

  test('should add hits taken from floorStats', () => {
    expect(
      calculateGameStats(
        { lifetimeHitsTaken: 5 } as GameStats,
        { hitsTaken: 3 } as FloorStats,
      ).lifetimeHitsTaken,
    ).toEqual(8);
    expect(
      calculateGameStats(
        { lifetimeHitsTaken: 0 } as GameStats,
        { hitsTaken: 4 } as FloorStats,
      ).lifetimeHitsTaken,
    ).toEqual(4);
  });

  test('should increment floors100percent when floor completed at 100%', () => {
    expect(
      calculateGameStats(
        { floors100percent: 2 } as GameStats,
        {
          coinsCollected: 10,
          coins: 10,
          monstersDefeated: 5,
          monsters: 5,
          treasuresOpened: 3,
          treasures: 3,
        } as FloorStats,
      ).floors100percent,
    ).toEqual(3);

    expect(
      calculateGameStats(
        { floors100percent: 0 } as GameStats,
        {
          coinsCollected: 7,
          coins: 7,
          monstersDefeated: 4,
          monsters: 4,
          treasuresOpened: 2,
          treasures: 2,
        } as FloorStats,
      ).floors100percent,
    ).toEqual(1);

    expect(
      calculateGameStats(
        { floors100percent: 1 } as GameStats,
        {
          coinsCollected: 0,
          coins: 5,
          monstersDefeated: 0,
          monsters: 3,
          treasuresOpened: 0,
          treasures: 1,
        } as FloorStats,
      ).floors100percent,
    ).toEqual(1);
  });

  test('should increment floorsNoDamage when floor completed without taking damage', () => {
    expect(
      calculateGameStats(
        { floorsNoDamage: 3 } as GameStats,
        {
          hitsTaken: 0,
          monstersDefeated: 6,
          monsters: 6,
        } as FloorStats,
      ).floorsNoDamage,
    ).toEqual(4);

    expect(
      calculateGameStats(
        { floorsNoDamage: 0 } as GameStats,
        {
          hitsTaken: 0,
          monstersDefeated: 4,
          monsters: 4,
        } as FloorStats,
      ).floorsNoDamage,
    ).toEqual(1);

    expect(
      calculateGameStats(
        { floorsNoDamage: 2 } as GameStats,
        {
          hitsTaken: 2,
          monstersDefeated: 5,
          monsters: 5,
        } as FloorStats,
      ).floorsNoDamage,
    ).toEqual(2);
  });
});
