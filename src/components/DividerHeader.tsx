import { classNames } from '../lib/classNames';

export type DividerHeaderProps = {
  className?: string;
  title: string;
};

export function DividerHeader({ className, title }: DividerHeaderProps) {
  const classes = classNames(
    'text-sm mb-2 relative flex items-center w-full justify-center',
    className,
  );

  return (
    <div className={classes}>
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-stone-500"></div>
      </div>
      <span className="relative bg-white dark:bg-stone-950 px-2">{title}</span>
    </div>
  );
}
