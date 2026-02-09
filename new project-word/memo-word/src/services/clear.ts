import { db } from '@/db';
import { CURRENT_PROFILE_ID_STORAGE_KEY, SKIP_WORD_SEED_ONCE_STORAGE_KEY } from '@/store/storageKeys';

export async function clearAllData(): Promise<void> {
  localStorage.setItem(SKIP_WORD_SEED_ONCE_STORAGE_KEY, '1');
  localStorage.removeItem(CURRENT_PROFILE_ID_STORAGE_KEY);

  await db.delete();

  window.location.href = '/profiles';
}
