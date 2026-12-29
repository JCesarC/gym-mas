import type { ComponentPropsWithoutRef } from 'react';

export const buttonVariants = {
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-soft text-content',
  highlight: 'bg-highlight text-on-highlight',
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

const buttonSizes = {
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-16 px-6 text-lg',
} as const;

export type ButtonSize = keyof typeof buttonSizes;

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-3xl font-semibold disabled:opacity-50 ${buttonVariants[variant]} ${buttonSizes[size]}${className ? ` ${className}` : ''}`}
    />
  );
}
