import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Rating } from 'ts-fsrs';

import { buildStudyQueue, type StudyItem } from '@/services/studyQueue';
import { gradeWord } from '@/services/memory';
import type { BehaviorSignals, Profile } from '@/types';

export interface RatingCounts {
  [Rating.Again]: number;
  [Rating.Hard]: number;
  [Rating.Good]: number;
  [Rating.Easy]: number;
}

export interface StudySessionSummary {
  startedAt: number;
  endedAt: number;
  durationMs: number;
  newLearnedCount: number;
  reviewCount: number;
  ratingCounts: RatingCounts;
}

interface UseStudySessionResult {
  isLoading: boolean;
  items: StudyItem[];
  currentIndex: number;
  currentItem: StudyItem | null;
  isFlipped: boolean;
  progressText: string;
  dueCount: number;
  newCount: number;
  flip: () => void;
  rate: (rating: Rating.Again | Rating.Hard | Rating.Good | Rating.Easy) => Promise<void>;
  recordAudioPlay: () => void;
  recordAIAssistTriggered: () => void;
  summary: StudySessionSummary | null;
  endSession: () => void;
}

const EMPTY_COUNTS: RatingCounts = {
  [Rating.Again]: 0,
  [Rating.Hard]: 0,
  [Rating.Good]: 0,
  [Rating.Easy]: 0,
};

function buildSignals(
  profile: Profile,
  viewDurationMs: number,
  audioPlayCount: number,
  aiAssistTriggered: boolean
): BehaviorSignals | undefined {
  if (profile.type !== 'child') {
    return undefined;
  }

  return {
    viewDurationMs,
    audioPlayCount,
    aiAssistTriggered,
  };
}

export function useStudySession(profile: Profile | null): UseStudySessionResult {
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<StudyItem[]>([]);
  const [dueCount, setDueCount] = useState(0);
  const [newCount, setNewCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [ratingCounts, setRatingCounts] = useState<RatingCounts>(EMPTY_COUNTS);
  const [newLearnedCount, setNewLearnedCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [summary, setSummary] = useState<StudySessionSummary | null>(null);

  const startedAtRef = useRef<number | null>(null);
  const flippedAtRef = useRef<number | null>(null);
  const audioPlayCountRef = useRef(0);
  const aiAssistTriggeredRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const currentItem = items[currentIndex] ?? null;

  const progressText = useMemo(() => {
    if (items.length === 0) {
      return '0/0';
    }

    return `${Math.min(currentIndex + 1, items.length)}/${items.length}`;
  }, [currentIndex, items.length]);

  const endSession = useCallback(() => {
    const startedAt = startedAtRef.current;
    if (!startedAt || summary) {
      return;
    }

    const endedAt = Date.now();
    setSummary({
      startedAt,
      endedAt,
      durationMs: Math.max(0, endedAt - startedAt),
      newLearnedCount,
      reviewCount,
      ratingCounts,
    });
  }, [newLearnedCount, ratingCounts, reviewCount, summary]);

  useEffect(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    startedAtRef.current = null;
    flippedAtRef.current = null;
    audioPlayCountRef.current = 0;
    aiAssistTriggeredRef.current = false;

    setItems([]);
    setDueCount(0);
    setNewCount(0);
    setCurrentIndex(0);
    setIsFlipped(false);
    setRatingCounts(EMPTY_COUNTS);
    setNewLearnedCount(0);
    setReviewCount(0);
    setSummary(null);

    const activeProfile = profile;
    if (!activeProfile) {
      setIsLoading(false);
      return;
    }

    let isCancelled = false;

    async function load(p: Profile): Promise<void> {
      setIsLoading(true);
      startedAtRef.current = Date.now();

      try {
        const now = new Date();
        const queue = await buildStudyQueue(p, now);
        if (isCancelled) {
          return;
        }

        setItems(queue.items);
        setDueCount(queue.dueCount);
        setNewCount(queue.newCount);

        const ms = Math.max(0, p.maxMinutesPerSession) * 60_000;
        if (ms > 0) {
          timeoutRef.current = window.setTimeout(() => {
            endSession();
          }, ms);
        }
      } catch (error) {
        console.error('Failed to build study queue:', error);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void load(activeProfile);

    return () => {
      isCancelled = true;
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [endSession, profile]);

  useEffect(() => {
    if (summary) {
      return;
    }

    if (!isLoading && items.length > 0 && currentIndex >= items.length) {
      endSession();
    }
  }, [currentIndex, endSession, isLoading, items.length, summary]);

  const flip = useCallback(() => {
    if (!currentItem || summary) {
      return;
    }

    if (isFlipped) {
      return;
    }

    setIsFlipped(true);
    flippedAtRef.current = Date.now();
  }, [currentItem, isFlipped, summary]);

  const recordAudioPlay = useCallback(() => {
    audioPlayCountRef.current += 1;
  }, []);

  const recordAIAssistTriggered = useCallback(() => {
    aiAssistTriggeredRef.current = true;
  }, []);

  const rate = useCallback(
    async (rating: Rating.Again | Rating.Hard | Rating.Good | Rating.Easy) => {
      if (!profile || !currentItem || summary) {
        return;
      }

      const now = Date.now();
      const flippedAt = flippedAtRef.current;
      const viewDurationMs = flippedAt ? Math.max(0, now - flippedAt) : 0;

      const behaviorSignals = buildSignals(
        profile,
        viewDurationMs,
        audioPlayCountRef.current,
        aiAssistTriggeredRef.current
      );

      try {
        await gradeWord(profile, currentItem.word.id, rating, {
          behaviorSignals,
          now: new Date(now),
        });
      } catch (error) {
        console.error('Failed to grade word:', error);
        return;
      }

      setRatingCounts((prev) => ({
        ...prev,
        [rating]: prev[rating] + 1,
      }));

      if (currentItem.type === 'new') {
        setNewLearnedCount((c) => c + 1);
      } else {
        setReviewCount((c) => c + 1);
      }

      audioPlayCountRef.current = 0;
      aiAssistTriggeredRef.current = false;
      flippedAtRef.current = null;
      setIsFlipped(false);

      setCurrentIndex((i) => i + 1);
    },
    [currentItem, profile, summary]
  );

  return {
    isLoading,
    items,
    currentIndex,
    currentItem,
    isFlipped,
    progressText,
    dueCount,
    newCount,
    flip,
    rate,
    recordAudioPlay,
    recordAIAssistTriggered,
    summary,
    endSession,
  };
}
