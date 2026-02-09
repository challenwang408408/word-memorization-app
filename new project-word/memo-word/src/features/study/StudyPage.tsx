import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, Card, RatingBar, Typography } from '@/components/design';
import { useCurrentProfile, useStudySession } from '@/hooks';
import { getCardDisplay } from '@/services/display';
import { useSessionSummaryStore } from '@/store/useSessionSummaryStore';

export function StudyPage(): JSX.Element {
  const navigate = useNavigate();
  const { profile, isLoading: isProfileLoading } = useCurrentProfile();
  const session = useStudySession(profile);
  const setSummary = useSessionSummaryStore((s) => s.setSummary);

  useEffect(() => {
    if (!session.summary) {
      return;
    }

    setSummary({
      startedAt: session.summary.startedAt,
      endedAt: session.summary.endedAt,
      durationMs: session.summary.durationMs,
      newLearnedCount: session.summary.newLearnedCount,
      reviewCount: session.summary.reviewCount,
      ratingCounts: session.summary.ratingCounts,
    });

    navigate('/summary', { replace: true });
  }, [navigate, session.summary, setSummary]);

  if (isProfileLoading) {
    return <div className="min-h-screen px-5 py-10">加载中…</div>;
  }

  if (!profile) {
    return <div className="min-h-screen px-5 py-10">未选择学习人格</div>;
  }

  if (session.summary) {
    return <div className="min-h-screen px-5 py-10">正在跳转…</div>;
  }

  if (session.isLoading) {
    return <div className="min-h-screen px-5 py-10">正在加载学习任务…</div>;
  }

  const item = session.currentItem;
  if (!item) {
    return <div className="min-h-screen px-5 py-10">今天没有需要学习的卡片</div>;
  }

  const isChild = profile.type === 'child';
  const display = getCardDisplay(item.word, profile);
  const titleVariant = isChild ? 'largeTitle' : 'title1';

  return (
    <div className="min-h-screen px-5 py-10 pb-40">
      <div className="mx-auto w-full max-w-md space-y-4">
        {!isChild && (
          <div className="flex items-center justify-between">
            <Typography tone="secondary">{session.progressText}</Typography>
            <Button variant="ghost" onClick={session.endSession}>
              结束
            </Button>
          </div>
        )}

        <Card variant="glassRegular" interactive className="text-center">
          <button type="button" className="w-full" onClick={session.flip}>
            <div className="space-y-3">
              <Typography as="div" variant={titleVariant}>
                {display.spelling}
              </Typography>
              {display.phonetic && <Typography tone="secondary">{display.phonetic}</Typography>}

              {session.isFlipped ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    {display.definitions.map((d, idx) => (
                      <div key={`${d.pos}-${idx}`}>
                        <Typography as="div" variant="title2">
                          {d.pos} {d.cn}
                        </Typography>
                        {'en' in d && d.en && <Typography tone="secondary">{d.en}</Typography>}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Typography tone="secondary">点击查看释义</Typography>
              )}
            </div>
          </button>
        </Card>
      </div>

      {session.isFlipped && (
        <RatingBar
          profileType={profile.type}
          onRate={(rating) => void session.rate(rating)}
        />
      )}
    </div>
  );
}
