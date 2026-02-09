import { v4 as uuidv4 } from 'uuid';

import { db } from '@/db';
import type { Card, Profile, ReviewLog } from '@/types';

import type { ExportPayload } from './export';

function toDate(value: unknown): Date {
  if (value instanceof Date) {
    return value;
  }
  if (typeof value === 'number' || typeof value === 'string') {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) {
      return d;
    }
  }
  throw new Error('Invalid date');
}

function normalizeCard(input: Card, profileId: string): Card {
  return {
    ...input,
    id: undefined,
    profileId,
    due: toDate(input.due),
    last_review: input.last_review ? toDate(input.last_review) : undefined,
  };
}

function normalizeReviewLog(input: ReviewLog, profileId: string, cardId: number): ReviewLog {
  return {
    ...input,
    id: undefined,
    profileId,
    cardId,
    due: toDate(input.due),
    review: toDate(input.review),
    reviewTime: typeof input.reviewTime === 'number' ? input.reviewTime : toDate(input.review).getTime(),
  };
}

function isExportPayload(value: unknown): value is ExportPayload {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const v = value as ExportPayload;
  return Array.isArray(v.profiles) && Array.isArray(v.cards) && Array.isArray(v.reviewLogs);
}

export async function importData(file: File, onProgress?: (p: number) => void): Promise<void> {
  const text = await file.text();

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error('Invalid JSON');
  }

  if (!isExportPayload(raw)) {
    throw new Error('Invalid export format');
  }

  const payload = raw;

  const existingProfileIds = new Set((await db.profiles.toArray()).map((p) => p.id));
  const profileIdMap = new Map<string, string>();

  for (const profile of payload.profiles) {
    const nextId = existingProfileIds.has(profile.id) ? uuidv4() : profile.id;
    profileIdMap.set(profile.id, nextId);
  }

  const totalSteps = payload.profiles.length + payload.cards.length + payload.reviewLogs.length;
  let completedSteps = 0;

  function report(): void {
    if (!onProgress) {
      return;
    }
    const p = totalSteps === 0 ? 1 : completedSteps / totalSteps;
    onProgress(Math.min(1, Math.max(0, p)));
  }

  await db.transaction('rw', db.profiles, db.cards, db.reviewLogs, async () => {
    for (const profile of payload.profiles) {
      const newId = profileIdMap.get(profile.id);
      if (!newId) {
        throw new Error('Profile id mapping missing');
      }

      const normalized: Profile = { ...profile, id: newId };
      await db.profiles.put(normalized);
      completedSteps += 1;
      report();
    }

    const cardIdMap = new Map<number, number>();

    for (const card of payload.cards) {
      const mappedProfileId = profileIdMap.get(card.profileId);
      if (!mappedProfileId) {
        continue;
      }

      const oldId = card.id;
      if (typeof oldId !== 'number') {
        throw new Error('Exported card missing id');
      }

      const normalized = normalizeCard(card, mappedProfileId);
      const newId = await db.cards.add(normalized);
      cardIdMap.set(oldId, newId);
      completedSteps += 1;
      report();
    }

    for (const log of payload.reviewLogs) {
      const mappedProfileId = profileIdMap.get(log.profileId);
      if (!mappedProfileId) {
        continue;
      }

      const mappedCardId = cardIdMap.get(log.cardId);
      if (!mappedCardId) {
        continue;
      }

      const normalized = normalizeReviewLog(log, mappedProfileId, mappedCardId);
      await db.reviewLogs.add(normalized);
      completedSteps += 1;
      report();
    }
  });

  onProgress?.(1);
}
