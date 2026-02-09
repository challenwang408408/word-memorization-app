import type { Card as FSRSCard } from 'ts-fsrs';

export { State } from 'ts-fsrs';

export interface Card extends FSRSCard {
  id?: number;
  wordId: string;
  profileId: string;
}
