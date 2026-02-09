import { beforeEach, describe, expect, it } from 'vitest';

import { Rating, State, createEmptyCard as createEmptyFSRSCard, generatorParameters } from 'ts-fsrs';

import { db } from '@/db';
import { resetDb } from '@/test/dbTestUtils';
import type { Profile, Word } from '@/types';

import { gradeWord } from './memory';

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
    spelling: 'apple',
    phonetic: '/a/',
    definitions: [{ pos: 'n.', cn: '苹果', en: 'apple' }],
    examples: [{ en: 'I eat an apple.', cn: '我吃苹果。' }],
    tags: ['basic'],
  };
}

describe('memory service', () => {
  beforeEach(async () => {
    await resetDb();
  });

  it('grades a new word and persists card + review log', async () => {
    const profile = makeProfile('p1');
    await db.profiles.add(profile);

    await db.words.add(makeWord('w1'));

    const next = await gradeWord(profile, 'w1', Rating.Good, {
      now: new Date('2026-01-01T00:00:00.000Z'),
    });

    expect(next.profileId).toBe('p1');
    expect(next.wordId).toBe('w1');
    expect(next.state).not.toBe(State.New);

    const cards = await db.cards.toArray();
    expect(cards).toHaveLength(1);

    const logs = await db.reviewLogs.toArray();
    expect(logs).toHaveLength(1);
    expect(logs[0]?.profileId).toBe('p1');
    expect(typeof logs[0]?.reviewTime).toBe('number');
  });

  it('does not create duplicate cards for the same word', async () => {
    const profile = makeProfile('p1');
    await db.profiles.add(profile);
    await db.words.add(makeWord('w1'));

    const base = createEmptyFSRSCard(new Date('2026-01-01T00:00:00.000Z'));
    await db.cards.add({
      ...base,
      wordId: 'w1',
      profileId: 'p1',
    });

    await gradeWord(profile, 'w1', Rating.Easy, {
      now: new Date('2026-01-02T00:00:00.000Z'),
    });

    const cards = await db.cards.toArray();
    expect(cards).toHaveLength(1);

    const logs = await db.reviewLogs.toArray();
    expect(logs).toHaveLength(1);
  });
});
