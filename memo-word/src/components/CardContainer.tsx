import React from 'react';
import { cn } from '../utils/cn';

interface CardContainerProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}

export const CardContainer: React.FC<CardContainerProps> = ({
  children,
  className,
  onClick,
  interactive = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-surface rounded-xl shadow-sm border border-black/5 p-6 md:p-10',
        'relative w-full max-w-2xl mx-auto overflow-hidden',
        interactive && 'cursor-pointer hover:shadow-md transition-shadow duration-300',
        className
      )}
    >
      {children}
    </div>
  );
};
