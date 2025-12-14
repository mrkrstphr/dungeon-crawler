import { isNil } from 'ramda';
import { availableAchievements } from '../state';
import type { Achievement, GameState } from '../types';

export function awardAchievements(state: GameState): Achievement['id'][] {
  const preAwardedAchievements = state.achievementsEarned;

  const unawardedAchievements = availableAchievements.filter(
    (achievement) => !preAwardedAchievements.includes(achievement.id),
  );

  const newlyAwardedAchievements = unawardedAchievements.filter(
    (achievement) => {
      if (achievement.conditions.floor !== undefined) {
        if (state.floor < achievement.conditions.floor) {
          return false;
        }
      }

      if (achievement.conditions.lifetimeMonstersDefeated !== undefined) {
        if (
          isNil(state.gameStats.lifetimeMonstersDefeated) ||
          state.gameStats.lifetimeMonstersDefeated <
            achievement.conditions.lifetimeMonstersDefeated
        ) {
          return false;
        }
      }

      if (achievement.conditions.lifetimeCoins !== undefined) {
        if (
          isNil(state.gameStats.lifetimeCoins) ||
          state.gameStats.lifetimeCoins < achievement.conditions.lifetimeCoins
        ) {
          return false;
        }
      }

      if (achievement.conditions.floorsNoDamage !== undefined) {
        if (
          isNil(state.gameStats.floorsNoDamage) ||
          state.gameStats.floorsNoDamage < achievement.conditions.floorsNoDamage
        ) {
          return false;
        }
      }

      if (achievement.conditions.floors100percent !== undefined) {
        if (
          isNil(state.gameStats.floors100percent) ||
          state.gameStats.floors100percent <
            achievement.conditions.floors100percent
        ) {
          return false;
        }
      }

      return true;
    },
  );

  return newlyAwardedAchievements.map((a) => a.id);
}
