import React from 'react';
import { cn } from '../../utils/cn';
import { useProfileStore } from '../../store/useProfileStore';

export type TypographyVariant = 'hero' | 'h1' | 'h2' | 'body' | 'caption' | 'small';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'label';
  variant?: TypographyVariant;
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  className,
  as,
  variant = 'body',
}) => {
  const { currentProfile } = useProfileStore();
  const isChild = currentProfile?.type === 'child';

  const sizes = {
    hero: 'text-4xl md:text-5xl font-serif font-bold tracking-tight',
    h1: 'text-2xl md:text-3xl font-sans font-bold',
    h2: 'text-xl md:text-2xl font-sans font-semibold',
    body: 'text-base font-sans leading-relaxed',
    caption: 'text-sm font-sans text-text-secondary',
    small: 'text-xs font-sans text-text-secondary',
  };

  const childSizes = {
    hero: 'text-5xl md:text-6xl font-round font-extrabold tracking-wide',
    h1: 'text-3xl md:text-4xl font-round font-bold',
    h2: 'text-2xl md:text-3xl font-round font-bold',
    body: 'text-lg font-round leading-loose',
    caption: 'text-base font-round text-text-secondary',
    small: 'text-sm font-round text-text-secondary',
  };

  const selectedSizes = isChild ? childSizes : sizes;

  const Component = as || (variant === 'hero' ? 'h1' : variant === 'h1' ? 'h1' : variant === 'h2' ? 'h2' : 'p');

  return (
    <Component className={cn(selectedSizes[variant], 'text-text-primary', className)}>
      {children}
    </Component>
  );
};
