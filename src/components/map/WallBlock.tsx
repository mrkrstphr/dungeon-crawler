import { Block } from './Block';

export const WallBlock = ({ type }: { type: '1' | '2' }) => {
  const classes =
    type === '1'
      ? 'bg-stone-200 dark:bg-stone-700'
      : 'bg-stone-300 dark:bg-stone-600';

  return <Block className={classes} />;
};
