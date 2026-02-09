import { create } from 'zustand';

import { CURRENT_PROFILE_ID_STORAGE_KEY } from './storageKeys';

interface ProfileStoreState {
  currentProfileId: string | null;
  setCurrentProfileId: (profileId: string | null) => void;
}

function getInitialProfileId(): string | null {
  return localStorage.getItem(CURRENT_PROFILE_ID_STORAGE_KEY);
}

export const useProfileStore = create<ProfileStoreState>((set) => ({
  currentProfileId: getInitialProfileId(),
  setCurrentProfileId: (profileId) => {
    if (profileId) {
      localStorage.setItem(CURRENT_PROFILE_ID_STORAGE_KEY, profileId);
    } else {
      localStorage.removeItem(CURRENT_PROFILE_ID_STORAGE_KEY);
    }

    set({ currentProfileId: profileId });
  },
}));
