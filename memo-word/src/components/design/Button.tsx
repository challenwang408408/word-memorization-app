import React from 'react';
import { cn } from '../../utils/cn';
import { useProfileStore } from '../../store/useProfileStore';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  isLoading?: boolean;
  glass?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading,
  glass = false,
  ...props
}) => {
  const { currentProfile } = useProfileStore();
  const isChild = currentProfile?.type === 'child';

  const baseStyles = 'inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed tap-active';
  
  const variants = {
    primary: isChild 
      ? 'bg-brand-child text-white rounded-full font-bold shadow-md hover:brightness-110 border-2 border-white/20'
      : 'bg-brand-adult text-white rounded-xl font-medium shadow-sm hover:opacity-90',
    secondary: 'bg-surface text-text-primary border border-gray-200 hover:bg-gray-50 rounded-xl',
    ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-gray-100/50 rounded-xl',
    danger: 'bg-red-500 text-white hover:bg-red-600 rounded-xl',
    icon: 'p-2 rounded-full hover:bg-black/5',
  };

  if (glass) {
    variants.secondary = 'glass-regular text-text-primary hover:bg-white/40 rounded-xl border-white/40';
    variants.ghost = 'hover:glass-regular text-text-secondary hover:text-text-primary rounded-xl';
  }

  const sizes = {
    sm: isChild ? 'text-base px-4 py-2' : 'text-sm px-3 py-1.5',
    md: isChild ? 'text-lg px-6 py-3' : 'text-base px-4 py-2',
    lg: isChild ? 'text-xl px-8 py-4' : 'text-lg px-6 py-3',
    xl: isChild ? 'text-2xl px-10 py-5' : 'text-xl px-8 py-4',
    icon: isChild ? 'p-3' : 'p-2',
  };

  const activeSize = variant === 'icon' ? sizes.icon : sizes[size];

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
