import type { IconBaseProps } from 'react-icons';
import { FaRegHeart, FaSpaghettiMonsterFlying } from 'react-icons/fa6';
import { GiSpiderWeb } from 'react-icons/gi';
import { IoMenuOutline } from 'react-icons/io5';
import { LuMessageSquareWarning, LuSword } from 'react-icons/lu';
import { PiCoinLight, PiStairs, PiTreasureChestThin } from 'react-icons/pi';
import { classNames } from '../lib/classNames';

export type IconProps = IconBaseProps & {
  type:
    | 'coin'
    | 'heart'
    | 'menu'
    | 'monster'
    | 'player'
    | 'stairs'
    | 'treasure'
    | 'warning'
    | 'web';
};

// Map icons using our name to react-icons to make it easier to swap out and remember the names
export function Icon({ className, type, ...props }: IconProps) {
  switch (type) {
    case 'heart':
      return (
        <FaRegHeart
          className={classNames(className, 'fill-red-500')}
          {...props}
        />
      );
    case 'monster':
      return (
        <FaSpaghettiMonsterFlying
          className={classNames(className, 'fill-green-500')}
          {...props}
        />
      );
    case 'web':
      return (
        <GiSpiderWeb
          className={classNames(
            className,
            'fill-stone-400 dark:fill-stone-500',
          )}
          {...props}
        />
      );
    case 'menu':
      return <IoMenuOutline className={className} {...props} />;
    case 'warning':
      return <LuMessageSquareWarning className={className} {...props} />;
    case 'player':
      return (
        <LuSword
          className={classNames(className, 'text-blue-500')}
          {...props}
        />
      );
    case 'coin':
      return (
        <PiCoinLight
          className={classNames(
            className,
            'fill-yellow-600 dark:fill-yellow-500',
          )}
        />
      );
    case 'stairs':
      return <PiStairs className={className} {...props} />;
    case 'treasure':
      return (
        <PiTreasureChestThin
          className={classNames(
            className,
            'fill-yellow-600 dark:text-yellow-500',
          )}
          {...props}
        />
      );
    default:
      return null;
  }
}
