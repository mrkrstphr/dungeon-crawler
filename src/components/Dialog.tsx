export type DialogProps = {
  children: React.ReactNode;
  open?: boolean;
};

export const Dialog = ({ children, open }: DialogProps) => (
  <div
    className={`absolute bg-stone-500/50 dark:bg-stone-900/50 right-0 left-0 z-40 p-8 bottom-0 top-0 flex flex-col justify-center items-center transition-opacity duration-200 ${
      open ? 'opacity-100' : 'pointer-events-none opacity-0'
    }`}
  >
    <div className="rounded-md border bg-white dark:bg-stone-950 border-stone-300 text-stone-600 dark:text-stone-300 dark:border-stone-700 shadow-stone-400 dark:shadow-stone-700 p-4 shadow-[5px_5px] z-40 w-full flex flex-col gap-2">
      {children}
    </div>
  </div>
);
