import { State } from 'ts-fsrs';

import { db } from '@/db';
import type { Card, Profile, Word } from '@/types';

export type StudyItemType = 'new' | 'review';

export interface StudyItem {
  type: StudyItemType;
  word: Word;
  card?: Card;
}

interface BuildQueueResult {
  items: StudyItem[];
  dueCount: number;
  newCount: number;
}

async function getStudiedWordIds(profileId: string): Promise<Set<string>> {
  const cards = await db.cards.where('profileId').equals(profileId).toArray();
  return new Set(cards.map((c) => c.wordId));
}

async function getDueCards(profileId: string, now: Date): Promise<Card[]> {
  const dueCards = await db.cards
    .where('[profileId+due]')
    .between([profileId, new Date(0)], [profileId, now], true, true)
    .toArray();

  return dueCards.filter((c) => c.state !== State.New);
}

async function bulkGetWords(wordIds: string[]): Promise<Map<string, Word>> {
  const unique = Array.from(new Set(wordIds));
  const words = await db.words.bulkGet(unique);

  const map = new Map<string, Word>();
  for (const word of words) {
    if (word) {
      map.set(word.id, word);
    }
  }

  return map;
}

export async function buildStudyQueue(profile: Profile, now = new Date()): Promise<BuildQueueResult> {
  const dueCards = await getDueCards(profile.id, now);
  const dueSelected = dueCards.slice(0, profile.maxWordsPerSession);

  const remainingSlots = Math.max(0, profile.maxWordsPerSession - dueSelected.length);
  const newLimit = Math.min(profile.dailyNewWordsLimit, remainingSlots);

  const studiedWordIds = await getStudiedWordIds(profile.id);

  const allWords = await db.words.orderBy('id').toArray();
  const newWords: Word[] = [];
  for (const w of allWords) {
    if (newWords.length >= newLimit) {
      break;
    }
    if (!studiedWordIds.has(w.id)) {
      newWords.push(w);
    }
  }

  const dueWordMap = await bulkGetWords(dueSelected.map((c) => c.wordId));

  const dueItems: StudyItem[] = [];
  for (const card of dueSelected) {
    const word = dueWordMap.get(card.wordId);
    if (word) {
      dueItems.push({ type: 'review', word, card });
    }
  }

  const newItems: StudyItem[] = newWords.map((word) => ({ type: 'new', word }));

  return {
    items: [...dueItems, ...newItems],
    dueCount: dueItems.length,
    newCount: newItems.length,
  };
}
