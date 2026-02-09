import type { ElementType, HTMLAttributes } from 'react';

import { cn } from '@/utils';

type TypographyVariant = 'largeTitle' | 'title1' | 'title2' | 'headline' | 'body' | 'caption';

type TypographyTone = 'primary' | 'secondary' | 'tertiary' | 'inherit';

interface TypographyProps<TTag extends ElementType> extends HTMLAttributes<HTMLElement> {
  as?: TTag;
  variant?: TypographyVariant;
  tone?: TypographyTone;
}

const VARIANT_CLASSES: Record<TypographyVariant, string> = {
  largeTitle: 'text-3xl font-bold tracking-tight',
  title1: 'text-2xl font-bold',
  title2: 'text-xl font-semibold',
  headline: 'text-base font-semibold',
  body: 'text-base font-normal leading-relaxed',
  caption: 'text-xs text-secondary',
};

const TONE_CLASSES: Record<TypographyTone, string> = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
  inherit: 'text-inherit',
};

export function Typography<TTag extends ElementType = 'div'>(
  props: TypographyProps<TTag>
): JSX.Element {
  const { as, className, variant = 'body', tone = 'primary', ...rest } = props;
  const Component = (as ?? 'div') as ElementType;

  return (
    <Component
      className={cn(
        'font-sans',
        VARIANT_CLASSES[variant],
        variant === 'caption' ? undefined : TONE_CLASSES[tone],
        className
      )}
      {...rest}
    />
  );
}
