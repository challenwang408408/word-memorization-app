import { create } from 'zustand';

import { Rating } from 'ts-fsrs';

export interface SessionSummary {
  startedAt: number;
  endedAt: number;
  durationMs: number;
  newLearnedCount: number;
  reviewCount: number;
  ratingCounts: Record<Rating.Again | Rating.Hard | Rating.Good | Rating.Easy, number>;
}

interface SessionSummaryStoreState {
  summary: SessionSummary | null;
  setSummary: (summary: SessionSummary) => void;
  clearSummary: () => void;
}

export const useSessionSummaryStore = create<SessionSummaryStoreState>((set) => ({
  summary: null,
  setSummary: (summary) => set({ summary }),
  clearSummary: () => set({ summary: null }),
}));
