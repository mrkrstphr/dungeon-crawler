export function Die({
  className,
  value,
  onClick,
}: {
  className?: string;
  value: number;
  onClick?: () => void;
}) {
  const classes = [
    'flex flex-col gap-1.5 justify-center items-center size-12 border border-stone-500 rounded-sm',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const displayValue = Math.max(1, Math.min(6, value));

  return (
    <div className={classes} onClick={onClick}>
      <div className="flex items-center justify-center gap-1.5">
        <Pip hidden={[1, 2, 3].includes(displayValue)} />
        <Pip hidden />
        <Pip hidden={displayValue === 1} />
      </div>
      <div className="flex items-center justify-center gap-1.5">
        <Pip hidden={displayValue !== 6} />
        <Pip hidden={[2, 4, 6].includes(displayValue)} />
        <Pip hidden={displayValue !== 6} />
      </div>
      <div className="flex items-center justify-center gap-1.5">
        <Pip hidden={displayValue === 1} />
        <Pip hidden />
        <Pip hidden={[1, 2, 3].includes(displayValue)} />
      </div>
    </div>
  );
}

const Pip = ({ hidden = false }: { hidden?: boolean }) => (
  <div
    className={`size-1.5 rounded-full bg-stone-800 dark:bg-stone-100 ${
      hidden ? 'invisible' : ''
    }`}
  ></div>
);
