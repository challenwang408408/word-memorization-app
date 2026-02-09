import React, { useState } from 'react';
import { useProfileStore } from '../../store/useProfileStore';
import { DashboardLayout } from '../../components/DashboardLayout';
import { Typography } from '../../components/design/Typography';
import { Button } from '../../components/design/Button';
import { Card } from '../../components/design/Card';
import { MotionWrapper } from '../../components/design/MotionWrapper';
import { ProfileSelector } from './ProfileSelector';
import { useNavigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const { currentProfile, setProfile } = useProfileStore();
  const [showProfileSelector, setShowProfileSelector] = useState(false);
  const navigate = useNavigate();

  if (!currentProfile || showProfileSelector) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <MotionWrapper animation="fade-in" className="w-full max-w-md space-y-8">
          <div className="text-center">
            <Typography variant="hero" className="mb-2 text-brand-adult">单词宝</Typography>
            <Typography variant="body" className="text-text-secondary">选择你的学习档案</Typography>
          </div>
          <Card variant="thick" className="p-8">
            <ProfileSelector onSelect={(p) => {
              setProfile(p);
              setShowProfileSelector(false);
            }} />
          </Card>
        </MotionWrapper>
      </div>
    );
  }

  return (
    <DashboardLayout
      headerProps={{
        profileName: currentProfile.name,
        onProfileClick: () => setShowProfileSelector(true),
        onSettingsClick: () => console.log('Settings clicked'),
      }}
    >
      <MotionWrapper animation="fade-in" className="space-y-8 mt-8">
        <section className="text-center space-y-8">
          <div className="relative inline-block group cursor-pointer hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 bg-brand-adult/10 rounded-full blur-xl group-hover:bg-brand-adult/20 transition-colors"></div>
            <svg className="w-48 h-48 transform -rotate-90 relative z-10">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-white/30"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 88}
                strokeDashoffset={2 * Math.PI * 88 * 0.75}
                strokeLinecap="round"
                className={currentProfile.type === 'adult' ? 'text-brand-adult' : 'text-brand-child'}
              />
            </svg>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <Typography variant="hero" className="leading-none">25</Typography>
              <Typography variant="small" className="uppercase tracking-widest mt-2">今日待学</Typography>
            </div>
          </div>

          <div className="flex justify-center">
            <Button 
              size="xl" 
              variant="primary"
              onClick={() => navigate('/study')}
              className="w-full max-w-xs shadow-xl shadow-brand-adult/20"
            >
              开始学习
            </Button>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4">
          <Card variant="regular" className="p-6 text-center" interactive>
            <Typography variant="h2" className="text-brand-adult">12</Typography>
            <Typography variant="small" className="mt-1">新单词</Typography>
          </Card>
          <Card variant="regular" className="p-6 text-center" interactive>
            <Typography variant="h2" className="text-brand-adult">85%</Typography>
            <Typography variant="small" className="mt-1">记忆率</Typography>
          </Card>
        </div>
      </MotionWrapper>
    </DashboardLayout>
  );
};
