import { useNavigate } from 'react-router-dom';

import { Rating } from 'ts-fsrs';

import { Button, Card, Typography } from '@/components/design';
import { useSessionSummaryStore } from '@/store/useSessionSummaryStore';

function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}分${seconds}秒`;
}

export function SummaryPage(): JSX.Element {
  const navigate = useNavigate();
  const summary = useSessionSummaryStore((s) => s.summary);
  const clearSummary = useSessionSummaryStore((s) => s.clearSummary);

  if (!summary) {
    return <div className="min-h-screen px-5 py-10">暂无本次学习记录</div>;
  }

  return (
    <div className="min-h-screen px-5 py-10">
      <div className="mx-auto w-full max-w-md space-y-6">
        <Typography as="h1" variant="title1">
          结算
        </Typography>

        <Card variant="glassRegular" className="space-y-3">
          <div className="flex items-center justify-between">
            <Typography tone="secondary">学习时长</Typography>
            <Typography>{formatDuration(summary.durationMs)}</Typography>
          </div>
          <div className="flex items-center justify-between">
            <Typography tone="secondary">新学</Typography>
            <Typography>{summary.newLearnedCount}</Typography>
          </div>
          <div className="flex items-center justify-between">
            <Typography tone="secondary">复习</Typography>
            <Typography>{summary.reviewCount}</Typography>
          </div>
        </Card>

        <Card variant="glassRegular" className="space-y-2">
          <Typography as="h2" variant="headline">
            评分
          </Typography>
          <Typography tone="secondary">
            忘记 {summary.ratingCounts[Rating.Again]} · 困难 {summary.ratingCounts[Rating.Hard]} · 良好{' '}
            {summary.ratingCounts[Rating.Good]} · 简单 {summary.ratingCounts[Rating.Easy]}
          </Typography>
        </Card>

        <Button
          className="w-full"
          onClick={() => {
            clearSummary();
            navigate('/', { replace: true });
          }}
        >
          返回首页
        </Button>
      </div>
    </div>
  );
}
