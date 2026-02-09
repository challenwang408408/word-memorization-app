import { generatorParameters } from 'ts-fsrs';
import { v4 as uuidv4 } from 'uuid';

import { db } from '@/db';
import {
  adultDisplaySettings,
  childDisplaySettings,
  type Profile,
  type ProfileType,
} from '@/types';

function getDefaults(type: ProfileType): Pick<
  Profile,
  'dailyNewWordsLimit' | 'displaySettings' | 'maxMinutesPerSession' | 'maxWordsPerSession'
> {
  if (type === 'adult') {
    return {
      dailyNewWordsLimit: 20,
      displaySettings: adultDisplaySettings,
      maxMinutesPerSession: 30,
      maxWordsPerSession: 30,
    };
  }

  return {
    dailyNewWordsLimit: 5,
    displaySettings: childDisplaySettings,
    maxMinutesPerSession: 10,
    maxWordsPerSession: 10,
  };
}

export async function createProfile(name: string, type: ProfileType): Promise<Profile> {
  const now = Date.now();
  const defaults = getDefaults(type);

  const profile: Profile = {
    id: uuidv4(),
    name,
    type,
    fsrsParams: generatorParameters(),
    displaySettings: defaults.displaySettings,
    maxWordsPerSession: defaults.maxWordsPerSession,
    maxMinutesPerSession: defaults.maxMinutesPerSession,
    dailyNewWordsLimit: defaults.dailyNewWordsLimit,
    createdAt: now,
  };

  await db.profiles.add(profile);
  return profile;
}

export async function getProfiles(): Promise<Profile[]> {
  return db.profiles.orderBy('createdAt').toArray();
}

export async function getProfile(id: string): Promise<Profile | undefined> {
  return db.profiles.get(id);
}

export async function updateProfile(id: string, updates: Partial<Omit<Profile, 'id'>>): Promise<void> {
  await db.profiles.update(id, updates);
}

export async function deleteProfile(id: string): Promise<void> {
  await db.transaction('rw', db.profiles, db.cards, db.reviewLogs, async () => {
    await db.reviewLogs.where('profileId').equals(id).delete();
    await db.cards.where('profileId').equals(id).delete();
    await db.profiles.delete(id);
  });
}
