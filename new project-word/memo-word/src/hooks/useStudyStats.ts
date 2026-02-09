import { useEffect, useState } from 'react';

import {
  getDueCount,
  getNewCount,
  getRetentionRate,
  getTodayLearned,
} from '@/services/stats';
import { useProfileStore } from '@/store/useProfileStore';

interface StudyStats {
  dueCount: number;
  newCount: number;
  retentionRate: number | null;
  todayLearned: number;
}

interface UseStudyStatsResult {
  isLoading: boolean;
  stats: StudyStats;
}

export function useStudyStats(): UseStudyStatsResult {
  const profileId = useProfileStore((s) => s.currentProfileId);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<StudyStats>({
    dueCount: 0,
    newCount: 0,
    retentionRate: null,
    todayLearned: 0,
  });

  useEffect(() => {
    let isCancelled = false;

    async function load(): Promise<void> {
      if (!profileId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {
        const now = new Date();

        const [dueCount, newCount, retentionRate, todayLearned] = await Promise.all([
          getDueCount(profileId, now),
          getNewCount(profileId),
          getRetentionRate(profileId, 7, now),
          getTodayLearned(profileId, now),
        ]);

        if (isCancelled) {
          return;
        }

        setStats({ dueCount, newCount, retentionRate, todayLearned });
      } catch (error) {
        console.error('Failed to load stats:', error);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void load();

    return () => {
      isCancelled = true;
    };
  }, [profileId]);

  return { isLoading, stats };
}
