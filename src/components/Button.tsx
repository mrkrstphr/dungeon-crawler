import type { ButtonHTMLAttributes } from 'react';
import { classNames } from '../lib/classNames';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: 'sm' | 'md' | 'lg';
};

export function Button({
  children,
  className,
  disabled,
  size = 'md',
  ...props
}: ButtonProps) {
  const classes = classNames(
    'group relative inline-flex items-center justify-center overflow-hidden',
    !disabled &&
      'transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
    'font-medium rounded-md border',
    'border-stone-300 bg-transparent text-stone-600 shadow-stone-400 dark:shadow-stone-700',
    'dark:text-stone-300 dark:border-stone-700',
    !disabled && 'hover:bg-stone-100 dark:hover:bg-stone-900 cursor-pointer',
    !disabled && '',
    size === 'sm' && 'h-8 px-2 shadow-[3px_3px]',
    size === 'md' && 'h-12 px-6 shadow-[5px_5px]',
    size === 'lg' && 'h-14 px-8 shadow-[5px_5px]',
    disabled && 'cursor-not-allowed opacity-50',
    className,
  );
  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
