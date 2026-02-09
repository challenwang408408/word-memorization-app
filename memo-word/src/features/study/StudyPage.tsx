import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StudyLayout } from '../../components/StudyLayout';
import { Flashcard } from './Flashcard';
import { Button } from '../../components/design/Button';
import { Typography } from '../../components/design/Typography';
import { MotionWrapper } from '../../components/design/MotionWrapper';
import { Rating } from 'ts-fsrs';
import { useStudySession } from '../../hooks/useStudySession';

export const StudyPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    queue,
    currentIndex,
    isFlipped,
    isLoading,
    setIsFlipped,
    handleGrade,
    currentProfile
  } = useStudySession();

  if (isLoading) return <div className="min-h-screen flex items-center justify-center text-text-secondary">正在准备学习内容...</div>;
  if (queue.length === 0) return (
    <StudyLayout headerProps={{ onClose: () => navigate('/') }}>
      <MotionWrapper animation="scale-in" className="text-center pt-20 px-4">
        <Typography variant="hero" className="mb-6 text-brand-adult">🎉</Typography>
        <Typography variant="h2" className="mb-4">今日任务已完成！</Typography>
        <Typography variant="body" className="text-text-secondary mb-12 max-w-xs mx-auto">
          你已经完成了所有待复习的卡片。保持每天进步一点点！
        </Typography>
        <Button size="lg" onClick={() => navigate('/')} className="shadow-lg hover:shadow-xl w-full max-w-xs">返回首页</Button>
      </MotionWrapper>
    </StudyLayout>
  );

  const currentItem = queue[currentIndex];

  return (
    <StudyLayout 
      headerProps={{ 
        onClose: () => navigate('/'),
        progress: { current: currentIndex + 1, total: queue.length }
      }}
    >
      <div className="max-w-xl mx-auto w-full space-y-8 pb-8">
        <Flashcard 
          word={currentItem.word}
          profile={currentProfile!}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped(true)}
        />

        {isFlipped && (
          <MotionWrapper animation="slide-up" className="grid grid-cols-4 gap-2 md:gap-4 px-2">
            <Button 
              variant="secondary"
              glass
              className="bg-fsrs-again/20 hover:bg-fsrs-again text-gray-800 border-fsrs-again/50 h-auto py-4 flex flex-col gap-1" 
              onClick={() => handleGrade(Rating.Again)}
            >
              <span className="font-bold">{currentProfile?.type === 'child' ? '忘' : '忘记'}</span>
              <span className="text-xs opacity-60">1分钟</span>
            </Button>
            <Button 
              variant="secondary"
              glass
              className="bg-fsrs-hard/20 hover:bg-fsrs-hard text-gray-800 border-fsrs-hard/50 h-auto py-4 flex flex-col gap-1" 
              onClick={() => handleGrade(Rating.Hard)}
            >
              <span className="font-bold">{currentProfile?.type === 'child' ? '难' : '困难'}</span>
              <span className="text-xs opacity-60">5分钟</span>
            </Button>
            <Button 
              variant="secondary"
              glass
              className="bg-fsrs-good/20 hover:bg-fsrs-good text-gray-800 border-fsrs-good/50 h-auto py-4 flex flex-col gap-1" 
              onClick={() => handleGrade(Rating.Good)}
            >
              <span className="font-bold">{currentProfile?.type === 'child' ? '会' : '良好'}</span>
              <span className="text-xs opacity-60">1天</span>
            </Button>
            <Button 
              variant="secondary"
              glass
              className="bg-fsrs-easy/20 hover:bg-fsrs-easy text-gray-800 border-fsrs-easy/50 h-auto py-4 flex flex-col gap-1" 
              onClick={() => handleGrade(Rating.Easy)}
            >
              <span className="font-bold">{currentProfile?.type === 'child' ? '熟' : '简单'}</span>
              <span className="text-xs opacity-60">4天</span>
            </Button>
          </MotionWrapper>
        )}
      </div>
    </StudyLayout>
  );
};
