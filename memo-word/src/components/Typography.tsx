import React from 'react';
import { cn } from '../utils/cn';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
}

export const Typography: React.FC<TypographyProps & { variant?: 'hero' | 'h1' | 'h2' | 'body' | 'caption' }> = ({
  children,
  className,
  as,
  variant = 'body',
}) => {
  const styles = {
    hero: 'font-serif text-3xl md:text-5xl font-bold text-text-primary tracking-tight',
    h1: 'font-sans text-2xl md:text-3xl font-bold text-text-primary',
    h2: 'font-sans text-xl md:text-2xl font-semibold text-text-primary',
    body: 'font-sans text-base text-text-primary leading-relaxed',
    caption: 'font-sans text-sm text-text-secondary',
  };

  const Component = as || (variant === 'body' || variant === 'caption' ? 'p' : 'h1');

  return (
    <Component className={cn(styles[variant], className)}>
      {children}
    </Component>
  );
};
