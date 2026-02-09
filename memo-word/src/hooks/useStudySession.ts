import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfileStore } from '../store/useProfileStore';
import { db } from '../db';
import { FSRSService } from '../services/fsrs';
import type { Card, Word, ReviewLog } from '../types';
import { Rating, type Card as FSRSCard } from 'ts-fsrs';

export const useStudySession = () => {
  const { currentProfile } = useProfileStore();
  const navigate = useNavigate();
  
  const [queue, setQueue] = useState<{ card: Card; word: Word }[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!currentProfile) {
      navigate('/');
      return;
    }
    loadQueue();
  }, [currentProfile]);

  const loadQueue = async () => {
    if (!currentProfile) return;
    setIsLoading(true);

    const now = new Date();
    
    const dueCards = await db.cards
      .where('[profileId+state]')
      .between([currentProfile.id, 0], [currentProfile.id, 4])
      .filter(card => card.due <= now)
      .limit(20)
      .toArray();

    let newCards: Card[] = [];
    if (dueCards.length < 10) {
      const allWords = await db.words.limit(50).toArray();
      const existingCardWordIds = new Set((await db.cards.where('profileId').equals(currentProfile.id).toArray()).map(c => c.wordId));
      
      const wordsForNewCards = allWords.filter(w => !existingCardWordIds.has(w.id)).slice(0, 10);
      
      const fsrs = new FSRSService(currentProfile);
      const emptyCard = fsrs.createEmptyCard(now);

      newCards = wordsForNewCards.map(w => ({
        ...emptyCard,
        wordId: w.id,
        profileId: currentProfile.id
      } as Card));
    }

    const mixedCards = [...dueCards, ...newCards];
    
    const queueWithWords = await Promise.all(mixedCards.map(async (card) => {
      const word = await db.words.get(card.wordId);
      return word ? { card, word } : null;
    }));

    setQueue(queueWithWords.filter(Boolean) as { card: Card; word: Word }[]);
    setIsLoading(false);
  };

  const handleGrade = async (rating: Rating) => {
    if (!currentProfile || !queue[currentIndex]) return;

    const { card } = queue[currentIndex];
    const fsrs = new FSRSService(currentProfile);
    
    const schedulingCards = fsrs.schedule(card as FSRSCard);
    
    const result = schedulingCards[rating as keyof typeof schedulingCards] as any;
    
    if (!result) {
      console.error('Invalid rating result');
      return;
    }

    const updatedCard: Card = {
      ...result.card,
      wordId: card.wordId,
      profileId: card.profileId,
      id: card.id 
    };
    
    if (card.id) {
      await db.cards.put(updatedCard);
    } else {
      await db.cards.add(updatedCard);
    }

    const log: ReviewLog = {
      ...result.log,
      cardId: updatedCard.id as number,
      profileId: currentProfile.id
    };
    await db.reviewLogs.add(log);

    setIsFlipped(false);
    
    if (currentIndex < queue.length - 1) {
      setCurrentIndex(c => c + 1);
    } else {
      alert('Session Complete!');
      navigate('/');
    }
  };

  return {
    queue,
    currentIndex,
    isFlipped,
    isLoading,
    setIsFlipped,
    handleGrade,
    currentProfile
  };
};
