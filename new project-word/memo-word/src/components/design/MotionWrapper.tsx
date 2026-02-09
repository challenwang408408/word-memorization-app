import type { ReactNode } from 'react';

import { motion } from 'framer-motion';

import { cn } from '@/utils';

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
}

export function MotionWrapper(props: MotionWrapperProps): JSX.Element {
  const { children, className } = props;

  return (
    <motion.div
      className={cn('min-h-screen', className)}
      initial={{ x: 40, opacity: 0, boxShadow: '-20px 0 50px rgba(0,0,0,0.15)' }}
      animate={{ x: 0, opacity: 1, boxShadow: '0px 0 0px rgba(0,0,0,0)' }}
      exit={{ x: -40, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}
