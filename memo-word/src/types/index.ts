import type { Card as FSRSCard, ReviewLog as FSRSReviewLog, FSRSParameters } from 'ts-fsrs';

export type ProfileType = 'adult' | 'child';

export interface Profile {
  id: string;
  name: string;
  type: ProfileType;
  fsrsParams: FSRSParameters;
  createdAt: number;
}

export interface Definition {
  pos: string;
  cn: string;
  en?: string;
}

export interface Example {
  en: string;
  cn: string;
}

export interface Word {
  id: string;
  spelling: string;
  phonetic: string;
  definitions: Definition[];
  examples: Example[];
  tags: string[];
}

export interface Card extends FSRSCard {
  id?: number;
  wordId: string;
  profileId: string;
}

export interface ReviewLog extends FSRSReviewLog {
  id?: number;
  cardId: number;
  profileId: string;
}
