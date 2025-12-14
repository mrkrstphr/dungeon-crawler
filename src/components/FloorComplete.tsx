import confetti from 'canvas-confetti';
import { useEffect, useState } from 'react';
import { useDescendAction } from '../hooks/actions/useDescendAction';
import { useFloorStats } from '../hooks/useFloorStats';
import { useRecentAchievements } from '../hooks/useRecentAchievements';
import { classNames } from '../lib/classNames';
import type { Achievement as AchievementType } from '../types';
import { Achievement } from './Achievement';
import { Button } from './Button';
import { Icon, type IconProps } from './Icon';
import { WalledFrame } from './WalledFrame';

const classes = (className: string | false | undefined) =>
  classNames(
    'inline-flex items-center justify-center gap-2',
    'font-medium rounded-md border',
    'border-stone-300 bg-transparent text-stone-600 shadow-stone-400 dark:shadow-stone-700',
    'dark:text-stone-300 dark:border-stone-700',
    'p-2',
    'flex-1',
    className,
  );

const FloorStat = ({
  className,
  icon,
  value,
}: {
  icon: IconProps['type'];
  className?: string;
  value: number;
}) => (
  <div className={classes(className)}>
    <Icon type={icon} />
    <div className="text-lg">{value}</div>
  </div>
);

function RecentAchievements({
  achievements,
  onClose,
}: {
  achievements: AchievementType[];
  onClose: () => void;
}) {
  return (
    <WalledFrame className="p-4 flex flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-2xl font-bold mb-2">New Achievement Earned!</h2>
      <p>
        Your hard work has paid off! You've earned the following achievements:
      </p>

      <div className="text-left flex flex-col gap-2 w-full">
        {achievements.map((achievement) => (
          <Achievement
            key={`recent-achievement-${achievement.id}`}
            achievement={achievement}
          />
        ))}
      </div>

      <Button type="button" onClick={onClose}>
        Continue
      </Button>
    </WalledFrame>
  );
}

function FloorCompleteInfo() {
  const descend = useDescendAction();
  const { coinsCollected, monstersDefeated, treasuresOpened } = useFloorStats();

  useEffect(() => {
    confetti({
      disableForReducedMotion: true,
      spread: 80,
      ticks: 100,
    });
  }, []);

  return (
    <WalledFrame className="p-4 flex flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-2xl font-bold mb-2">Floor Complete!</h2>

      <Icon type="award" className="size-12" />

      <div className="flex items-center gap-2 w-full py-1 md:py-2">
        <FloorStat
          icon="coin"
          className="text-yellow-500!"
          value={coinsCollected}
        />

        <FloorStat
          icon="monster"
          className="text-green-500!"
          value={monstersDefeated}
        />

        <FloorStat
          icon="treasure"
          className="text-yellow-500!"
          value={treasuresOpened}
        />
      </div>

      <p>
        You've survived the floor and made it to the exit! Beware what awaits as
        you descend to the next floor...
      </p>

      <Button className="mt-2 md:mt-4" onClick={descend}>
        Continue
      </Button>
    </WalledFrame>
  );
}

export function FloorComplete() {
  const recentAchievements = useRecentAchievements();
  const [recentAchievementsOpen, setRecentAchievementsOpen] = useState(
    recentAchievements.length > 0,
  );

  if (recentAchievementsOpen) {
    return (
      <RecentAchievements
        achievements={recentAchievements}
        onClose={() => setRecentAchievementsOpen(false)}
      />
    );
  }

  return <FloorCompleteInfo />;
}
