import { useStartMoveAction } from '../hooks/actions/useStartMoveAction';
import { useMode } from '../hooks/useMode';
import { useRoll } from '../hooks/useRoll';
import { useSettings } from '../hooks/useSettings';
import { classNames } from '../lib/classNames';
import { computeAllowedMoves } from '../lib/computeAllowedMoves';
import { isWall } from '../lib/map';
import { Tiles, type Map, type TileType } from '../types';
import { Icon, type IconProps } from './Icon';
import { Block } from './map/Block';
import { WallBlock } from './map/WallBlock';

const tileIconMap: Partial<Record<TileType, IconProps['type']>> = {
  [Tiles.COIN]: 'coin',
  [Tiles.EXIT]: 'stairs',
  [Tiles.HEALTH]: 'heart',
  [Tiles.MONSTER]: 'monster',
  [Tiles.PLAYER]: 'player',
  [Tiles.TREASURE]: 'treasure',
  [Tiles.WEB]: 'web',
};

function RenderBlock({
  cell,
  isAllowed,
  onClick,
}: {
  cell: TileType;
  isAllowed?: boolean;
  onClick: () => void;
}) {
  const classes = classNames(
    'size-3 md:size-4',
    isAllowed ? 'bg-blue-300/40 cursor-pointer' : 'bg-transparent',
  );

  const props = {
    className: classes,
    onClick,
  };

  if (cell in tileIconMap) {
    return (
      <Block {...props}>
        <Icon type={tileIconMap[cell]!} className={classes} />
      </Block>
    );
  }

  if (isWall(cell)) {
    return <WallBlock type={cell} />;
  }

  return <Block {...props} />;
}

export function GameMap({
  className,
  map,
  playerPosition,
}: {
  className?: string;
  map: Map;
  playerPosition: [number, number];
}) {
  const mode = useMode();
  const { moveAnyDirection } = useSettings();
  const roll = useRoll();
  const startMove = useStartMoveAction();

  const allowedMoves =
    mode === 'selectMove' && roll
      ? computeAllowedMoves(map, playerPosition, roll, moveAnyDirection)
      : new Set([]);

  const handleCellSelect = (x: number, y: number) => () => {
    if (mode !== 'selectMove' || !roll) return;

    if (allowedMoves.has(`${x},${y}`)) {
      startMove(x, y);
    }
  };

  const classes = classNames('flex flex-col gap-px', className);

  return (
    <div className={classes}>
      {map.map((row, y) => (
        <div key={y} className="flex items-center gap-px">
          {row.map((cell, x) => (
            <RenderBlock
              key={x}
              cell={
                playerPosition[0] === x && playerPosition[1] === y ? 'P' : cell
              }
              isAllowed={allowedMoves.has(`${x},${y}`)}
              onClick={handleCellSelect(x, y)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
