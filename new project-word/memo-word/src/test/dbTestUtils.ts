import { db } from '@/db';

export async function resetDb(): Promise<void> {
  try {
    db.close();
  } catch (error) {
    void error;
  }

  await db.delete();
  await db.open();
}
