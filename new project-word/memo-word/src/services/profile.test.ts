import { describe, expect, it, beforeEach } from 'vitest';

import { db } from '@/db';
import { resetDb } from '@/test/dbTestUtils';

import { createProfile } from './profile';

describe('profile service', () => {
  beforeEach(async () => {
    await resetDb();
  });

  it('creates adult profile with documented defaults', async () => {
    const profile = await createProfile('Alice', 'adult');

    expect(profile.name).toBe('Alice');
    expect(profile.type).toBe('adult');
    expect(profile.maxWordsPerSession).toBe(30);
    expect(profile.maxMinutesPerSession).toBe(30);
    expect(profile.dailyNewWordsLimit).toBe(20);
    expect(profile.displaySettings.maxDefinitions).toBe(3);
    expect(profile.displaySettings.showEnglishDefinition).toBe(true);

    const persisted = await db.profiles.get(profile.id);
    expect(persisted?.id).toBe(profile.id);
  });

  it('creates child profile with documented defaults', async () => {
    const profile = await createProfile('Bob', 'child');

    expect(profile.type).toBe('child');
    expect(profile.maxWordsPerSession).toBe(10);
    expect(profile.maxMinutesPerSession).toBe(10);
    expect(profile.dailyNewWordsLimit).toBe(5);
    expect(profile.displaySettings.maxDefinitions).toBe(1);
    expect(profile.displaySettings.showEnglishDefinition).toBe(false);

    const persisted = await db.profiles.get(profile.id);
    expect(persisted?.id).toBe(profile.id);
  });
});
