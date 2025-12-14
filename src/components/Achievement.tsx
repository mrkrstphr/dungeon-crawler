import type { Achievement as AchievementType } from '../types';
import { Icon } from './Icon';

export function Achievement({
  achievement,
  unearned = false,
}: {
  achievement: AchievementType;
  unearned?: boolean;
}) {
  return (
    <div
      className={`flex items-start gap-2 border border-stone-300 dark:border-stone-600 rounded-sm px-3 py-2 ${
        unearned ? 'text-stone-400 dark:text-stone-500' : ''
      }`}
    >
      <Icon
        type="trophy"
        className={`size-6 mt-2 inline-block ${
          unearned ? 'text-stone-300! dark:text-stone-500!' : 'text-yellow-500!'
        }`}
      />
      <div className="flex-1 text-left">
        <h3 className="text-lg font-semibold">{achievement.name}</h3>
        <p className="text-sm text-stone-500 dark:text-stone-400">
          {achievement.description}
        </p>
      </div>
    </div>
  );
}
