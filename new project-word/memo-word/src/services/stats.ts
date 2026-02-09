import { addDays, startOfDay } from 'date-fns';
import { Rating, State } from 'ts-fsrs';

import { db } from '@/db';

export async function getDueCount(profileId: string, now = new Date()): Promise<number> {
  const nowTime = now.getTime();

  return db.cards
    .where('[profileId+due]')
    .between([profileId, new Date(0)], [profileId, new Date(nowTime)], true, true)
    .and((card) => card.state !== State.New)
    .count();
}

export async function getTodayLearned(profileId: string, now = new Date()): Promise<number> {
  const start = startOfDay(now).getTime();
  const end = addDays(startOfDay(now), 1).getTime();

  return db.reviewLogs
    .where('[profileId+reviewTime]')
    .between([profileId, start], [profileId, end], true, false)
    .count();
}

export async function getRetentionRate(
  profileId: string,
  days: number,
  now = new Date()
): Promise<number | null> {
  const start = addDays(startOfDay(now), -days).getTime();
  const end = addDays(startOfDay(now), 1).getTime();

  const logs = await db.reviewLogs
    .where('[profileId+reviewTime]')
    .between([profileId, start], [profileId, end], true, false)
    .toArray();

  if (logs.length === 0) {
    return null;
  }

  const retained = logs.filter((l) => l.rating === Rating.Good || l.rating === Rating.Easy).length;
  return retained / logs.length;
}

export async function getNewCount(profileId: string): Promise<number> {
  const totalWords = await db.words.count();
  const cards = await db.cards.where('profileId').equals(profileId).toArray();
  const studiedWordIds = new Set(cards.map((c) => c.wordId));

  return Math.max(0, totalWords - studiedWordIds.size);
}
