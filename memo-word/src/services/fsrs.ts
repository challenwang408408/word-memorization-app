import { fsrs, FSRS, createEmptyCard, generatorParameters, type Card as FSRSCard } from 'ts-fsrs';
import type { Profile } from '../types';

export class FSRSService {
  private fsrs: FSRS;

  constructor(profile: Profile) {
    this.fsrs = fsrs(profile.fsrsParams);
  }

  schedule(card: FSRSCard, now: Date = new Date()) {
    return this.fsrs.repeat(card, now);
  }

  createEmptyCard(now: Date = new Date()) {
    return createEmptyCard(now);
  }

  get retrievability() {
    return this.fsrs.get_retrievability;
  }
}

export const defaultFSRSParams = generatorParameters();
