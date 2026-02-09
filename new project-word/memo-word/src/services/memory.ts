import { Rating } from 'ts-fsrs';

import { db } from '@/db';
import type { BehaviorSignals, Card, Profile, ReviewLog } from '@/types';

import { createEmptyCard, getGradeResult } from './fsrs';

async function getExistingCard(profileId: string, wordId: string): Promise<Card | undefined> {
  return db.cards
    .where('profileId')
    .equals(profileId)
    .and((card) => card.wordId === wordId)
    .first();
}

export async function gradeWord(
  profile: Profile,
  wordId: string,
  rating: Rating,
  options?: { behaviorSignals?: BehaviorSignals; now?: Date }
): Promise<Card> {
  const now = options?.now ?? new Date();

  return db.transaction('rw', db.cards, db.reviewLogs, async () => {
    const existing = await getExistingCard(profile.id, wordId);

    const card = existing ?? createEmptyCard(wordId, profile.id, now);
    const cardId = existing?.id ?? (await db.cards.add(card));

    const persistedCard: Card = { ...card, id: cardId };

    const { nextCard, log } = getGradeResult(persistedCard, profile.fsrsParams, rating, now);

    await db.cards.put(nextCard);

    const reviewLog: ReviewLog = {
      ...log,
      cardId,
      profileId: profile.id,
      reviewTime: log.review.getTime(),
      behaviorSignals: options?.behaviorSignals,
    };

    await db.reviewLogs.add(reviewLog);

    return nextCard;
  });
}
