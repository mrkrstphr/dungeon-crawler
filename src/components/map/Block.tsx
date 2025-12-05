export function Block({
  children,
  className,
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const classes = [
    'flex items-center justify-center size-5 md:size-6 border border-stone-300 dark:border-stone-800 rounded-sm',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div onClick={onClick} className={classes}>
      {children}
    </div>
  );
}
