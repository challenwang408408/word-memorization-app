import { describe, it, expect } from 'vitest';
import { FSRSService, defaultFSRSParams } from '../fsrs';
import type { Profile } from '../../types';
import { Rating, State } from 'ts-fsrs';

const mockProfile: Profile = {
  id: 'test-id',
  name: 'Test User',
  type: 'adult',
  fsrsParams: defaultFSRSParams,
  createdAt: Date.now(),
};

describe('FSRSService', () => {
  const service = new FSRSService(mockProfile);
  const now = new Date('2025-01-01T10:00:00Z');

  it('should create an empty card correctly', () => {
    const card = service.createEmptyCard(now);
    expect(card.state).toBe(State.New);
    expect(card.reps).toBe(0);
  });

  it('should schedule a new card correctly', () => {
    const card = service.createEmptyCard(now);
    const scheduling = service.schedule(card, now);
    
    const goodResult = scheduling[Rating.Good];
    expect(goodResult.card.due.getTime()).toBeGreaterThan(now.getTime());
    expect(goodResult.card.state).toBe(State.Learning); 
  });
});
