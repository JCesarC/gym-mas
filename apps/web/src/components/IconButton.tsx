import type { ComponentPropsWithoutRef } from 'react';

import { buttonVariants, type ButtonVariant } from './Button';
import { Icon, type IconName } from './Icon';

type IconButtonProps = ComponentPropsWithoutRef<'button'> & {
  icon: IconName;
  label: string;
  variant?: ButtonVariant;
};

export function IconButton({
  icon,
  label,
  variant = 'secondary',
  type = 'button',
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full ${buttonVariants[variant]}${className ? ` ${className}` : ''}`}
    >
      <Icon name={icon} />
    </button>
  );
}
