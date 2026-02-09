import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { motion } from 'framer-motion';

import { Button, Card, Typography } from '@/components/design';
import { useCurrentProfile, useStudyStats } from '@/hooks';
import { getProfiles } from '@/services/profile';
import { useProfileStore } from '@/store/useProfileStore';
import type { Profile, ProfileType } from '@/types';
import { cn } from '@/utils';

const THEME_STYLES: Record<ProfileType, {
  text: string;
  bg: string;
  avatarBg: string;
  avatarText: string;
  newIconBg: string;
  newIconText: string;
  buttonGradient: string;
  shadowColor: string;
}> = {
  adult: {
    text: 'text-theme-adult',
    bg: 'bg-theme-adult',
    avatarBg: 'bg-theme-adult-light',
    avatarText: 'text-theme-adult',
    newIconBg: 'bg-blue-100 dark:bg-blue-900/30',
    newIconText: 'text-blue-600 dark:text-blue-400',
    buttonGradient: '',
    shadowColor: 'shadow-brand/20',
  },
  child: {
    text: 'text-theme-child',
    bg: 'bg-theme-child',
    avatarBg: 'bg-theme-child-light',
    avatarText: 'text-theme-child',
    newIconBg: 'bg-green-100 dark:bg-green-900/30',
    newIconText: 'text-green-600 dark:text-green-400',
    buttonGradient: 'bg-gradient-to-r from-orange-400 to-pink-500 border-none',
    shadowColor: 'shadow-theme-child/20',
  },
};

interface CircularProgressProps {
  value: number;
  profileType: ProfileType;
}

function CircularProgress({ value, profileType }: CircularProgressProps): JSX.Element {
  const strokeClass = profileType === 'child' ? 'stroke-theme-child' : 'stroke-theme-adult';
  
  return (
    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
      <path
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        className="stroke-gray-200 dark:stroke-gray-700"
        strokeWidth="4"
      />
      <path
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        className={strokeClass}
        strokeWidth="4"
        strokeDasharray={`${value * 100}, 100`}
      />
    </svg>
  );
}

export function DashboardPage(): JSX.Element {
  const navigate = useNavigate();
  const { profile, isLoading: isProfileLoading } = useCurrentProfile();
  const { isLoading: isStatsLoading, stats } = useStudyStats();
  const currentProfileId = useProfileStore((s) => s.currentProfileId);
  const setCurrentProfileId = useProfileStore((s) => s.setCurrentProfileId);

  const [profiles, setProfiles] = useState<Profile[]>([]);

  useEffect(() => {
    let isCancelled = false;

    async function load(): Promise<void> {
      try {
        const list = await getProfiles();
        if (!isCancelled) {
          setProfiles(list);
        }
      } catch (e) {
        console.error(e);
      }
    }

    void load();

    return () => {
      isCancelled = true;
    };
  }, [currentProfileId]);

  if (isProfileLoading) {
    return <div className="min-h-screen px-5 py-10">加载中…</div>;
  }

  if (!profile) {
    return <div className="min-h-screen px-5 py-10">未选择学习人格</div>;
  }

  const todayNew = Math.min(stats.newCount, profile.dailyNewWordsLimit);
  const isChild = profile.type === 'child';
  const theme = THEME_STYLES[profile.type];

  return (
    <div className="min-h-screen px-6 py-12 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-md space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <Typography tone="secondary" className="text-sm font-medium uppercase tracking-wider opacity-70">
              Welcome back
            </Typography>
            <Typography as="h1" variant="largeTitle" className="mt-1 font-bold">
              {profile.name}
            </Typography>
          </div>
          <div
            className={cn(
              'h-12 w-12 rounded-full flex items-center justify-center',
              theme.avatarBg,
              theme.avatarText
            )}
          >
            <span className="text-xl font-bold">{profile.name[0]}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          <Card
            variant="glassPremium"
            className="col-span-2 p-6 flex flex-row items-center justify-between relative overflow-hidden group"
          >
            <div className="z-10 relative">
              <Typography tone="secondary" className="text-sm">
                Ready to Review
              </Typography>
              <div className="flex items-baseline gap-2 mt-2">
                <span className={cn('text-5xl font-extrabold tracking-tight', theme.text)}>
                  {isStatsLoading ? '--' : stats.dueCount}
                </span>
                <span className="text-lg opacity-60">words</span>
              </div>
            </div>
            <div
              className={cn(
                'absolute -right-6 -top-6 w-32 h-32 rounded-full opacity-10 blur-2xl',
                theme.bg
              )}
            />
          </Card>

          <Card variant="glassRegular" className="p-5 flex flex-col justify-between">
            <div
              className={cn(
                'h-8 w-8 rounded-full mb-3 flex items-center justify-center',
                theme.newIconBg,
                theme.newIconText
              )}
            >
              <span className="text-lg">+</span>
            </div>
            <div>
              <span className="text-2xl font-bold">{isStatsLoading ? '--' : todayNew}</span>
              <Typography tone="secondary" className="text-xs mt-1">
                New Today
              </Typography>
            </div>
          </Card>

          <Card variant="glassRegular" className="p-5 flex flex-col justify-between">
            <div className="relative w-10 h-10 mb-2">
              <CircularProgress 
                value={stats.retentionRate ?? 0} 
                profileType={profile.type} 
              />
            </div>
            <div>
              <span className="text-xl font-bold">
                {stats.retentionRate === null
                  ? '--'
                  : `${Math.round(stats.retentionRate * 100)}%`}
              </span>
              <Typography tone="secondary" className="text-xs mt-1">
                Retention
              </Typography>
            </div>
          </Card>
        </div>

        <Link to="/study">
          <Button
            variant="primary"
            className={cn(
              'w-full shadow-xl',
              theme.shadowColor,
              theme.buttonGradient
            )}
            size={isChild ? 'child' : 'adult'}
          >
            {isChild ? '🚀 Start Adventure!' : 'Start Session'}
          </Button>
        </Link>

        <div className="flex justify-center gap-6 pt-4">
          <Link
            to="/settings"
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            Settings
          </Link>
          <select
            value={currentProfileId ?? ''}
            onChange={(e) => {
              const nextId = e.target.value;
              if (!nextId) {
                return;
              }
              setCurrentProfileId(nextId);
              navigate('/', { replace: true });
            }}
            className="text-sm text-secondary hover:text-primary transition-colors bg-transparent outline-none cursor-pointer"
          >
             {profiles.map((p) => (
              <option key={p.id} value={p.id}>
                Switch to {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
