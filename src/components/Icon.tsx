import type { IconType } from 'react-icons';
import { FaRegHeart, FaSpaghettiMonsterFlying } from 'react-icons/fa6';
import { GiSpiderWeb } from 'react-icons/gi';
import { IoMenuOutline } from 'react-icons/io5';
import { LuMessageSquareWarning, LuSword } from 'react-icons/lu';
import { PiCoinLight, PiStairs, PiTreasureChestThin } from 'react-icons/pi';

export type IconProps = IconType & {
  className?: string;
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
export function Icon({ type, ...props }: IconProps) {
  switch (type) {
    case 'heart':
      return <FaRegHeart {...props} />;
    case 'monster':
      return <FaSpaghettiMonsterFlying {...props} />;
    case 'web':
      return <GiSpiderWeb {...props} />;
    case 'menu':
      return <IoMenuOutline {...props} />;
    case 'warning':
      return <LuMessageSquareWarning {...props} />;
    case 'player':
      return <LuSword {...props} />;
    case 'coin':
      return <PiCoinLight {...props} />;
    case 'stairs':
      return <PiStairs {...props} />;
    case 'treasure':
      return <PiTreasureChestThin {...props} />;
    default:
      return null;
  }
}
