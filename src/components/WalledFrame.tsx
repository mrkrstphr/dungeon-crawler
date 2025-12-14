import { GRID_HEIGHT, GRID_WIDTH } from '../constants';
import { randomWallType } from '../lib/map';
import { WallBlock } from './map/WallBlock';

export function WalledFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const topRow = Array.from({ length: GRID_WIDTH }).map(() => randomWallType());
  const leftColumn = Array.from({ length: GRID_HEIGHT - 2 }).map(() =>
    randomWallType(),
  );
  const rightColumn = Array.from({ length: GRID_HEIGHT - 2 }).map(() =>
    randomWallType(),
  );
  const bottomRow = Array.from({ length: GRID_WIDTH }).map(() =>
    randomWallType(),
  );

  const classes = ['w-76 md:w-92', className].filter(Boolean).join(' ');

  return (
    <div className="max-w-84 md:max-w-100 relative">
      <div className="flex flex-col items-center justify-center gap-px h-full">
        <div className="flex items-center gap-px">
          {topRow.map((wallType, index) => (
            <WallBlock key={`top-wall-${index}`} type={wallType} />
          ))}
        </div>
        <div className="flex w-full -gap-5">
          <div className="flex flex-col gap-px">
            {leftColumn.map((wallType, index) => (
              <WallBlock key={`left-wall-${index}`} type={wallType} />
            ))}
          </div>
          <div className={classes}>{children}</div>
          <div className="flex flex-col gap-px">
            {rightColumn.map((wallType, index) => (
              <WallBlock key={`right-wall-${index}`} type={wallType} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-px">
          {bottomRow.map((wallType, index) => (
            <WallBlock key={`top-wall-${index}`} type={wallType} />
          ))}
        </div>
      </div>
    </div>
  );
}
