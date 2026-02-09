import Dexie, { type Table } from 'dexie';

import type { Card, Profile, ReviewLog, Word } from '@/types';

export class MemoWordDB extends Dexie {
  profiles!: Table<Profile, string>;
  words!: Table<Word, string>;
  cards!: Table<Card, number>;
  reviewLogs!: Table<ReviewLog, number>;

  constructor() {
    super('MemoWordDB');

    this.version(1).stores({
      profiles: 'id',
      words: 'id, spelling, *tags',
      cards: '++id, wordId, profileId, [profileId+state], [profileId+due]',
      reviewLogs: '++id, cardId, profileId, reviewTime, [profileId+reviewTime]',
    });
  }
}

export const db = new MemoWordDB();
