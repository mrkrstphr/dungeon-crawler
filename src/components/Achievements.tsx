import { IoMdArrowBack } from 'react-icons/io';
import { useGameState } from '../hooks/useGameState';
import { availableAchievements } from '../state';
import { Achievement } from './Achievement';
import { Button } from './Button';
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
            <Achievement
              key={`achievement-${achievement.id}`}
              achievement={achievement}
              unearned={!earnedAchievements.includes(achievement.id)}
            />
          ))}
        </div>
      </div>
    </WalledFrame>
  );
}
