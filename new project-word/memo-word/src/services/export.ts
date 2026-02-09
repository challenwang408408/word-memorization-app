import { db } from '@/db';
import type { Card, Profile, ReviewLog } from '@/types';
import { downloadBlob, formatExportDate, slugifyFilename } from '@/utils';

export interface ExportPayload {
  version: string;
  exportedAt: number;
  profiles: Profile[];
  cards: Card[];
  reviewLogs: ReviewLog[];
}

async function buildProfilePayload(profileId: string): Promise<ExportPayload> {
  const profile = await db.profiles.get(profileId);
  if (!profile) {
    throw new Error('Profile not found');
  }

  const [cards, reviewLogs] = await Promise.all([
    db.cards.where('profileId').equals(profileId).toArray(),
    db.reviewLogs.where('profileId').equals(profileId).toArray(),
  ]);

  return {
    version: '1',
    exportedAt: Date.now(),
    profiles: [profile],
    cards,
    reviewLogs,
  };
}

async function buildAllPayload(): Promise<ExportPayload> {
  const [profiles, cards, reviewLogs] = await Promise.all([
    db.profiles.toArray(),
    db.cards.toArray(),
    db.reviewLogs.toArray(),
  ]);

  return {
    version: '1',
    exportedAt: Date.now(),
    profiles,
    cards,
    reviewLogs,
  };
}

export async function exportProfile(profileId: string): Promise<void> {
  const payload = await buildProfilePayload(profileId);
  const profileName = slugifyFilename(payload.profiles[0]?.name ?? 'profile');
  const date = formatExportDate(new Date(payload.exportedAt));
  const filename = `memo-word-${profileName}-${date}.json`;

  const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
  downloadBlob(filename, blob);
}

export async function exportAll(): Promise<void> {
  const payload = await buildAllPayload();
  const date = formatExportDate(new Date(payload.exportedAt));
  const filename = `memo-word-all-${date}.json`;

  const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
  downloadBlob(filename, blob);
}
