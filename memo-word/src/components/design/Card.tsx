import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'regular' | 'thick' | 'flat';
  interactive?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'regular',
  interactive = false,
  onClick
}) => {
  const styles = {
    regular: 'glass-regular rounded-2xl',
    thick: 'glass-thick rounded-2xl',
    flat: 'bg-surface rounded-2xl shadow-sm border border-gray-100',
  };

  return (
    <div 
      className={cn(
        styles[variant], 
        interactive && 'cursor-pointer tap-active hover:scale-[1.02] transition-transform duration-200',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
