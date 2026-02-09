import { forwardRef } from 'react';

import { cva, type VariantProps } from 'class-variance-authority';
import { motion, type HTMLMotionProps } from 'framer-motion';

import { cn } from '@/utils';

const cardVariants = cva('rounded-3xl shadow-card p-card', {
  variants: {
    variant: {
      default: 'bg-surface border border-white/20 dark:border-white/10',
      glassRegular: 'glass-regular',
      glassThick: 'glass-thick',
      glassPremium: 'glass-premium',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type CardVariant = NonNullable<VariantProps<typeof cardVariants>['variant']>;

export interface CardProps
  extends Omit<HTMLMotionProps<'div'>, 'ref'>,
    VariantProps<typeof cardVariants> {
  interactive?: boolean;
}

const springTransition = { type: 'spring', stiffness: 300, damping: 30 } as const;

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, interactive = false, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(cardVariants({ variant }), className)}
        whileHover={interactive ? { y: -4 } : undefined}
        whileTap={interactive ? { scale: 0.95 } : undefined}
        transition={springTransition}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

export { cardVariants };
