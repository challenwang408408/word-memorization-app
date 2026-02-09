import React from 'react';
import { cn } from '../../utils/cn';

interface MotionWrapperProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fade-in' | 'slide-up' | 'scale-in';
  delay?: 'none' | 'short' | 'medium' | 'long';
}

export const MotionWrapper: React.FC<MotionWrapperProps> = ({
  children,
  className,
  animation = 'fade-in',
  delay = 'none',
}) => {
  const delays = {
    none: '',
    short: 'delay-75',
    medium: 'delay-150',
    long: 'delay-300',
  };

  const animations = {
    'fade-in': 'animate-fade-in',
    'slide-up': 'animate-slide-up',
    'scale-in': 'animate-scale-in',
  };

  return (
    <div className={cn(animations[animation], delays[delay], className)}>
      {children}
    </div>
  );
};
