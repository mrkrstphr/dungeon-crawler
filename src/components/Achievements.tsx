import { IoMdArrowBack } from 'react-icons/io';
import { useGameState } from '../hooks/useGameState';
import { availableAchievements } from '../state';
import { Button } from './Button';
import { Icon } from './Icon';
import { WalledFrame } from './WalledFrame';

export function Achievements({ onClose }: { onClose?: () => void }) {
  const earnedAchievements = useGameState().achievementsEarned;

  return (
    <WalledFrame className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="">
          <Button type="button" size="sm" onClick={onClose}>
            <IoMdArrowBack className="size-4" />
          </Button>
        </div>
        <h2 className="flex-1 text-xl text-center">Achievements</h2>
        <div className="w-8">{/* spacer */}</div>
      </div>

      <p className="mt-2 md:mt-4 text-left">
        {earnedAchievements.length > 0
          ? 'You have earned the following achievements. Press on to earn more:'
          : 'The following achievements are available for those brave of heart:'}
      </p>

      <div className="h-84 max-h-84 overflow-auto mt-2 md:mt-4">
        <div className="flex flex-col gap-2">
          {availableAchievements.map((achievement) => (
            <div
              key={`achievement-${achievement.id}`}
              className={`flex items-start gap-2 border border-stone-300 dark:border-stone-600 rounded-sm px-3 py-2 ${
                earnedAchievements.includes(achievement.id)
                  ? ''
                  : 'text-stone-400 dark:text-stone-500'
              }`}
            >
              <Icon
                type="trophy"
                className={`size-6 mt-2 inline-block ${
                  earnedAchievements.includes(achievement.id)
                    ? 'text-yellow-500!'
                    : 'text-stone-300! dark:text-stone-500!'
                }`}
              />
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold">{achievement.name}</h3>
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </WalledFrame>
  );
}
