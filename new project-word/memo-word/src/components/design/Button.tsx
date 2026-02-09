import { forwardRef } from 'react';

import { cva, type VariantProps } from 'class-variance-authority';
import { motion, type HTMLMotionProps } from 'framer-motion';

import { cn } from '@/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full font-semibold select-none transition-colors',
  {
    variants: {
      variant: {
        primary: 'bg-brand text-brand-foreground',
        secondary: 'bg-surface/50 text-brand',
        ghost: 'bg-transparent text-brand',
        danger: 'bg-error text-white',
        success: 'bg-success text-white',
      },
      size: {
        adult: 'h-[50px] px-6 text-base',
        child: 'h-[60px] px-7 text-lg',
      },
      disabled: {
        true: 'opacity-50 pointer-events-none',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'adult',
      disabled: false,
    },
  }
);

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;

export interface ButtonProps
  extends Omit<HTMLMotionProps<'button'>, 'ref' | 'disabled'>,
    Omit<VariantProps<typeof buttonVariants>, 'disabled'> {
  disabled?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, disabled = false, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        type="button"
        whileTap={disabled ? undefined : { scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={cn(buttonVariants({ variant, size, disabled }), className)}
        disabled={disabled}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { buttonVariants };
