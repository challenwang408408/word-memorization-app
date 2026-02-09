import type { Word } from '@/types';

import { db } from './schema';

interface WordLibraryFile {
  version: string;
  description: string;
  wordCount: number;
  words: Word[];
}

export async function seedDatabase(): Promise<void> {
  const existingCount = await db.words.count();
  if (existingCount >= 50) {
    return;
  }

  const response = await fetch('/words.json');
  if (!response.ok) {
    throw new Error(`Failed to load words.json: ${response.status} ${response.statusText}`);
  }

  const payload = (await response.json()) as WordLibraryFile;
  if (!payload.words || payload.words.length === 0) {
    throw new Error('words.json payload missing words');
  }

  await db.transaction('rw', db.words, async () => {
    await db.words.bulkPut(payload.words);
  });
}
