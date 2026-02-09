import React from 'react';
import { cn } from '../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  profileType?: 'adult' | 'child';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  profileType = 'adult',
  size = 'md',
  isLoading,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: profileType === 'adult' 
      ? 'bg-brand-adult text-white hover:bg-opacity-90 rounded-md font-medium'
      : 'bg-brand-child text-white hover:scale-105 rounded-full font-bold shadow-sm',
    secondary: 'bg-surface text-text-primary border border-gray-200 hover:bg-gray-50 rounded-md',
    ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-gray-100/50 rounded-md',
    icon: 'p-2 rounded-full hover:bg-black/5',
  };

  const sizes = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-6 py-3',
    xl: 'text-xl px-8 py-4',
    icon: '',
  };

  const activeSize = variant === 'icon' ? '' : sizes[size];

  return (
    <button
      className={cn(baseStyles, variants[variant], activeSize, className)}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin mr-2">⏳</span>
      ) : null}
      {children}
    </button>
  );
};
