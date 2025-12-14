import type { IconBaseProps } from 'react-icons';
import {
  FaAward,
  FaHeartCirclePlus,
  FaRegHeart,
  FaSpaghettiMonsterFlying,
} from 'react-icons/fa6';
import { GiSpiderWeb } from 'react-icons/gi';
import { GoTrophy } from 'react-icons/go';
import { IoListOutline } from 'react-icons/io5';
import { LuShieldQuestion, LuSword } from 'react-icons/lu';
import {
  PiCoinLight,
  PiSmileyXEyes,
  PiStairs,
  PiTreasureChestThin,
} from 'react-icons/pi';
import { TbMessageShare } from 'react-icons/tb';
import { classNames } from '../lib/classNames';

export type IconProps = IconBaseProps & {
  type:
    | 'award'
    | 'coin'
    | 'confirm'
    | 'dead'
    | 'heart'
    | 'heart-plus'
    | 'menu'
    | 'messages'
    | 'monster'
    | 'player'
    | 'stairs'
    | 'treasure'
    | 'trophy'
    | 'web';
};

// Map icons using our name to react-icons to make it easier to swap out and remember the names
export function Icon({ className, type, ...props }: IconProps) {
  const cn = (...args: string[]) =>
    classNames(className, 'bg-transparent', ...args);

  switch (type) {
    case 'award':
      return <FaAward className={cn('text-yellow-500')} {...props} />;
    case 'confirm':
      return <LuShieldQuestion className={className} {...props} />;
    case 'dead':
      return <PiSmileyXEyes className={cn('fill-stone-500')} {...props} />;
    case 'heart':
      return <FaRegHeart className={cn('fill-red-500')} {...props} />;
    case 'heart-plus':
      return <FaHeartCirclePlus className={cn('fill-red-500')} {...props} />;
    case 'monster':
      return (
        <FaSpaghettiMonsterFlying className={cn('fill-green-500')} {...props} />
      );
    case 'web':
      return (
        <GiSpiderWeb
          className={cn('fill-stone-400 dark:fill-stone-500')}
          {...props}
        />
      );
    case 'menu':
      return <IoListOutline className={className} {...props} />;
    case 'messages':
      return <TbMessageShare className={className} {...props} />;
    case 'player':
      return <LuSword className={cn('text-blue-500')} {...props} />;
    case 'coin':
      return (
        <PiCoinLight className={cn('fill-yellow-600 dark:fill-yellow-500')} />
      );
    case 'stairs':
      return <PiStairs className={className} {...props} />;
    case 'treasure':
      return (
        <PiTreasureChestThin
          className={cn('fill-yellow-600 dark:fill-yellow-500')}
          {...props}
        />
      );
    case 'trophy':
      return <GoTrophy className={cn('text-yellow-500')} {...props} />;
    default:
      return null;
  }
}
