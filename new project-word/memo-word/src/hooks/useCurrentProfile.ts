import { useEffect, useState } from 'react';

import { getProfile } from '@/services/profile';
import type { Profile } from '@/types';
import { useProfileStore } from '@/store/useProfileStore';

interface UseCurrentProfileResult {
  isLoading: boolean;
  profile: Profile | null;
}

export function useCurrentProfile(): UseCurrentProfileResult {
  const profileId = useProfileStore((s) => s.currentProfileId);
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function load(): Promise<void> {
      if (!profileId) {
        setProfile(null);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {
        const p = await getProfile(profileId);
        if (!isCancelled) {
          setProfile(p ?? null);
        }
      } catch (error) {
        console.error('Failed to load profile:', error);
        if (!isCancelled) {
          setProfile(null);
        }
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

  return { isLoading, profile };
}
