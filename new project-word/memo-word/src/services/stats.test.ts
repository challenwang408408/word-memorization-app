import { beforeEach, describe, expect, it } from 'vitest';

import { State, createEmptyCard as createEmptyFSRSCard, generatorParameters } from 'ts-fsrs';

import { db } from '@/db';
import { resetDb } from '@/test/dbTestUtils';
import type { Profile, Word } from '@/types';

import { getDueCount, getNewCount } from './stats';

function makeProfile(id: string): Profile {
  return {
    id,
    name: 'P',
    type: 'adult',
    fsrsParams: generatorParameters(),
    displaySettings: {
      showPhonetic: true,
      maxDefinitions: 3,
      showEnglishDefinition: true,
      highlightWordInExample: true,
      fontSizeLevel: 1,
    },
    maxWordsPerSession: 30,
    maxMinutesPerSession: 30,
    dailyNewWordsLimit: 20,
    createdAt: Date.now(),
  };
}

function makeWord(id: string): Word {
  return {
    id,
    spelling: id,
    phonetic: '/x/',
    definitions: [{ pos: 'n.', cn: '测试' }],
    examples: [],
    tags: [],
  };
}

describe('stats service', () => {
  beforeEach(async () => {
    await resetDb();
  });

  it('counts due cards excluding New state', async () => {
    const profile = makeProfile('p1');
    await db.profiles.add(profile);

    await db.words.bulkAdd([makeWord('w1'), makeWord('w2')]);

    const base = createEmptyFSRSCard(new Date('2026-01-01T00:00:00.000Z'));

    await db.cards.bulkAdd([
      {
        ...base,
        state: State.Review,
        due: new Date('2026-01-01T00:00:00.000Z'),
        wordId: 'w1',
        profileId: 'p1',
      },
      {
        ...base,
        state: State.New,
        due: new Date('2026-01-01T00:00:00.000Z'),
        wordId: 'w2',
        profileId: 'p1',
      },
    ]);

    const count = await getDueCount('p1', new Date('2026-01-02T00:00:00.000Z'));
    expect(count).toBe(1);
  });

  it('counts new words as total minus studied wordIds', async () => {
    const profile = makeProfile('p1');
    await db.profiles.add(profile);

    await db.words.bulkAdd([makeWord('w1'), makeWord('w2'), makeWord('w3')]);

    const base = createEmptyFSRSCard(new Date('2026-01-01T00:00:00.000Z'));
    await db.cards.add({
      ...base,
      state: State.Learning,
      due: new Date('2026-01-01T00:00:00.000Z'),
      wordId: 'w1',
      profileId: 'p1',
    });

    const newCount = await getNewCount('p1');
    expect(newCount).toBe(2);
  });
});
