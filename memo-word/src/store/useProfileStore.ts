import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Profile } from '../types';
import { db } from '../db';
import { defaultFSRSParams } from '../services/fsrs';
import { v4 as uuidv4 } from 'uuid';

interface ProfileState {
  currentProfile: Profile | null;
  isLoading: boolean;
  
  setProfile: (profile: Profile) => void;
  loadProfile: (id: string) => Promise<void>;
  createProfile: (name: string, type: 'adult' | 'child') => Promise<void>;
  fetchAllProfiles: () => Promise<Profile[]>;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      currentProfile: null,
      isLoading: false,

      setProfile: (profile) => set({ currentProfile: profile }),

      loadProfile: async (id) => {
        set({ isLoading: true });
        try {
          const profile = await db.profiles.get(id);
          if (profile) {
            set({ currentProfile: profile });
          }
        } finally {
          set({ isLoading: false });
        }
      },

      createProfile: async (name, type) => {
        set({ isLoading: true });
        try {
          const newProfile: Profile = {
            id: uuidv4(),
            name,
            type,
            fsrsParams: defaultFSRSParams,
            createdAt: Date.now(),
          };
          await db.profiles.add(newProfile);
          set({ currentProfile: newProfile });
        } finally {
          set({ isLoading: false });
        }
      },

      fetchAllProfiles: async () => {
        return await db.profiles.toArray();
      }
    }),
    {
      name: 'memo-word-profile-storage',
      partialize: (state) => ({ currentProfile: state.currentProfile }),
    }
  )
);
