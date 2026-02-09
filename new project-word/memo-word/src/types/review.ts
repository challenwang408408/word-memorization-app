import type { ReviewLog as FSRSReviewLog } from 'ts-fsrs';

export { Rating } from 'ts-fsrs';

export interface BehaviorSignals {
  viewDurationMs: number;
  audioPlayCount: number;
  aiAssistTriggered: boolean;
}

export interface ReviewLog extends FSRSReviewLog {
  id?: number;
  cardId: number;
  profileId: string;
  reviewTime: number;
  behaviorSignals?: BehaviorSignals;
}
