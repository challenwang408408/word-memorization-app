import {
  createEmptyCard as createEmptyFSRSCard,
  fsrs,
  Rating,
  type FSRSParameters,
  type ReviewLog as FSRSReviewLog,
} from 'ts-fsrs';

import type { Card } from '@/types';

export function createEmptyCard(wordId: string, profileId: string, now = new Date()): Card {
  const base = createEmptyFSRSCard(now);
  return {
    ...base,
    wordId,
    profileId,
  };
}

export function getGradeResult(
  card: Card,
  params: FSRSParameters,
  rating: Rating,
  now = new Date()
): { nextCard: Card; log: FSRSReviewLog } {
  if (rating === Rating.Manual) {
    throw new Error('Manual rating is not supported');
  }

  const scheduler = fsrs(params);
  const recordLog = scheduler.repeat(card, now);
  const record = recordLog[rating];

  return {
    nextCard: {
      ...record.card,
      id: card.id,
      wordId: card.wordId,
      profileId: card.profileId,
    },
    log: record.log,
  };
}
