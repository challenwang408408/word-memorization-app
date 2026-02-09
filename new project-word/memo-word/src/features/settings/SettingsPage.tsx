import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Button, Card, Typography } from '@/components/design';
import { useCurrentProfile } from '@/hooks';
import { clearAllData } from '@/services/clear';
import { exportAll, exportProfile } from '@/services/export';
import { importData } from '@/services/import';
import { updateProfile } from '@/services/profile';

export function SettingsPage(): JSX.Element {
  const navigate = useNavigate();
  const { profile, isLoading } = useCurrentProfile();

  const [maxWords, setMaxWords] = useState('');
  const [maxMinutes, setMaxMinutes] = useState('');
  const [dailyNew, setDailyNew] = useState('');

  const [status, setStatus] = useState<string | null>(null);
  const [importProgress, setImportProgress] = useState<number | null>(null);

  useEffect(() => {
    if (!profile) {
      return;
    }

    setMaxWords(String(profile.maxWordsPerSession));
    setMaxMinutes(String(profile.maxMinutesPerSession));
    setDailyNew(String(profile.dailyNewWordsLimit));
  }, [profile]);

  const canSave = useMemo(() => {
    if (!profile) {
      return false;
    }

    const mw = Number(maxWords);
    const mm = Number(maxMinutes);
    const dn = Number(dailyNew);

    return Number.isFinite(mw) && mw > 0 && Number.isFinite(mm) && mm > 0 && Number.isFinite(dn) && dn >= 0;
  }, [dailyNew, maxMinutes, maxWords, profile]);

  if (isLoading) {
    return <div className="min-h-screen px-5 py-10">加载中…</div>;
  }

  if (!profile) {
    return <div className="min-h-screen px-5 py-10">未选择学习人格</div>;
  }

  return (
    <div className="min-h-screen px-5 py-10">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex items-end justify-between">
          <Typography as="h1" variant="title1">
            设置
          </Typography>
          <Link className="text-blue-500" to="/">
            首页
          </Link>
        </div>

        <Card variant="glassRegular" className="space-y-4">
          <Typography as="h2" variant="headline">
            学习上限
          </Typography>

          <label className="block space-y-1">
            <Typography as="div" variant="caption" tone="secondary">
              单次最多单词数
            </Typography>
            <input
              value={maxWords}
              onChange={(e) => setMaxWords(e.target.value)}
              className="h-[50px] w-full rounded-2xl border border-white/20 bg-surface/60 px-4 text-primary outline-none focus:border-blue-500"
            />
          </label>

          <label className="block space-y-1">
            <Typography as="div" variant="caption" tone="secondary">
              单次最多分钟数
            </Typography>
            <input
              value={maxMinutes}
              onChange={(e) => setMaxMinutes(e.target.value)}
              className="h-[50px] w-full rounded-2xl border border-white/20 bg-surface/60 px-4 text-primary outline-none focus:border-blue-500"
            />
          </label>

          <label className="block space-y-1">
            <Typography as="div" variant="caption" tone="secondary">
              每日新词上限
            </Typography>
            <input
              value={dailyNew}
              onChange={(e) => setDailyNew(e.target.value)}
              className="h-[50px] w-full rounded-2xl border border-white/20 bg-surface/60 px-4 text-primary outline-none focus:border-blue-500"
            />
          </label>

          <Button
            disabled={!canSave}
            onClick={() => {
              void (async () => {
                setStatus(null);

                try {
                  await updateProfile(profile.id, {
                    maxWordsPerSession: Number(maxWords),
                    maxMinutesPerSession: Number(maxMinutes),
                    dailyNewWordsLimit: Number(dailyNew),
                  });

                  setStatus('已保存');
                } catch (error) {
                  console.error(error);
                  setStatus('保存失败');
                }
              })();
            }}
          >
            保存
          </Button>

          {status ? <Typography tone="secondary">{status}</Typography> : null}
        </Card>

        <Card variant="glassRegular" className="space-y-3">
          <Typography as="h2" variant="headline">
            导出
          </Typography>
          <Button variant="secondary" className="w-full" onClick={() => void exportProfile(profile.id)}>
            导出当前人格
          </Button>
          <Button variant="secondary" className="w-full" onClick={() => void exportAll()}>
            导出全部数据
          </Button>
        </Card>

        <Card variant="glassRegular" className="space-y-3">
          <Typography as="h2" variant="headline">
            导入
          </Typography>
          <input
            type="file"
            accept="application/json"
            className="w-full"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) {
                return;
              }

              void (async () => {
                setStatus(null);
                setImportProgress(0);

                try {
                  await importData(file, (p) => {
                    setImportProgress(Math.round(p * 100));
                  });

                  setStatus('导入成功');
                  setImportProgress(100);
                  navigate('/profiles', { replace: true });
                } catch (error) {
                  console.error(error);
                  setStatus('导入失败');
                  setImportProgress(null);
                }
              })();
            }}
          />

          {importProgress !== null ? <Typography tone="secondary">导入进度：{importProgress}%</Typography> : null}
          {status ? <Typography tone="secondary">{status}</Typography> : null}
        </Card>

        <Card variant="glassThick" className="space-y-3">
          <Typography as="h2" variant="headline">
            危险操作
          </Typography>
          <Button
            variant="danger"
            className="w-full"
            onClick={() => {
              const ok = window.confirm('确认清空所有数据？');
              if (!ok) {
                return;
              }
              const ok2 = window.confirm('此操作不可撤销，确认继续？');
              if (!ok2) {
                return;
              }
              void clearAllData();
            }}
          >
            清空数据
          </Button>
        </Card>
      </div>
    </div>
  );
}
