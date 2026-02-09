import { forwardRef, type ReactNode } from 'react';

import { cva, type VariantProps } from 'class-variance-authority';
import { motion, type HTMLMotionProps } from 'framer-motion';

import { cn } from '@/utils';

const iconButtonVariants = cva(
  'inline-flex items-center justify-center rounded-full select-none transition-colors',
  {
    variants: {
      variant: {
        default: 'text-primary hover:bg-gray-100 dark:hover:bg-gray-800',
        ghost: 'text-secondary hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800',
        brand: 'text-brand hover:bg-brand/10',
      },
      size: {
        sm: 'h-8 w-8',
        md: 'h-10 w-10',
        lg: 'h-12 w-12',
      },
      disabled: {
        true: 'opacity-50 pointer-events-none',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      disabled: false,
    },
  }
);

export type IconButtonVariant = NonNullable<VariantProps<typeof iconButtonVariants>['variant']>;
export type IconButtonSize = NonNullable<VariantProps<typeof iconButtonVariants>['size']>;

export interface IconButtonProps
  extends Omit<HTMLMotionProps<'button'>, 'ref' | 'disabled' | 'children'>,
    Omit<VariantProps<typeof iconButtonVariants>, 'disabled'> {
  disabled?: boolean;
  icon: ReactNode;
  'aria-label': string;
}

const springTransition = { type: 'spring', stiffness: 300, damping: 30 } as const;

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, disabled = false, icon, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        type="button"
        whileTap={disabled ? undefined : { scale: 0.9 }}
        transition={springTransition}
        className={cn(iconButtonVariants({ variant, size, disabled }), className)}
        disabled={disabled}
        {...props}
      >
        {icon}
      </motion.button>
    );
  }
);

IconButton.displayName = 'IconButton';

export { iconButtonVariants };
