import type { ProfileType } from '@/types';

import { Rating } from 'ts-fsrs';

import { Button, type ButtonSize, type ButtonVariant } from './Button';
import { Card } from './Card';

type RatingValue = Rating.Again | Rating.Hard | Rating.Good | Rating.Easy;

interface RatingOption {
  rating: RatingValue;
  label: { adult: string; child: string };
  variant: { adult: ButtonVariant; child: ButtonVariant };
}

const RATING_OPTIONS: RatingOption[] = [
  {
    rating: Rating.Again,
    label: { adult: '忘记', child: '忘' },
    variant: { adult: 'secondary', child: 'danger' },
  },
  {
    rating: Rating.Hard,
    label: { adult: '困难', child: '难' },
    variant: { adult: 'secondary', child: 'secondary' },
  },
  {
    rating: Rating.Good,
    label: { adult: '良好', child: '会' },
    variant: { adult: 'secondary', child: 'secondary' },
  },
  {
    rating: Rating.Easy,
    label: { adult: '简单', child: '熟' },
    variant: { adult: 'secondary', child: 'primary' },
  },
];

export interface RatingBarProps {
  profileType: ProfileType;
  onRate: (rating: RatingValue) => void;
  disabled?: boolean;
}

export function RatingBar({ profileType, onRate, disabled = false }: RatingBarProps): JSX.Element {
  const isChild = profileType === 'child';
  const size: ButtonSize = isChild ? 'child' : 'adult';

  return (
    <div className="fixed inset-x-0 bottom-0 px-5 pb-6">
      <div className="mx-auto w-full max-w-md">
        <Card variant="glassThick" className="p-4">
          <div className="grid grid-cols-2 gap-3">
            {RATING_OPTIONS.map((option) => (
              <Button
                key={option.rating}
                size={size}
                variant={isChild ? option.variant.child : option.variant.adult}
                className="w-full"
                onClick={() => onRate(option.rating)}
                disabled={disabled}
              >
                {isChild ? option.label.child : option.label.adult}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
