import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, Card, Typography } from '@/components/design';
import { createProfile, getProfiles } from '@/services/profile';
import { useProfileStore } from '@/store/useProfileStore';
import type { ProfileType } from '@/types';

export function ProfileGatewayPage(): JSX.Element {
  const navigate = useNavigate();
  const setCurrentProfileId = useProfileStore((s) => s.setCurrentProfileId);

  const [profiles, setProfiles] = useState<{ id: string; name: string; type: ProfileType }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [name, setName] = useState('');
  const [type, setType] = useState<ProfileType>('adult');
  const [error, setError] = useState<string | null>(null);

  const canCreate = useMemo(() => name.trim().length > 0, [name]);

  useEffect(() => {
    let isCancelled = false;

    async function load(): Promise<void> {
      setIsLoading(true);
      try {
        const list = await getProfiles();
        if (!isCancelled) {
          setProfiles(list.map((p) => ({ id: p.id, name: p.name, type: p.type })));
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void load();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen px-5 py-10">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="space-y-1">
          <Typography as="h1" variant="largeTitle">
            MemoWord
          </Typography>
          <Typography as="p" tone="secondary">
            选择一个学习人格开始
          </Typography>
        </div>

        <Card variant="glassRegular" className="space-y-4">
          <Typography as="h2" variant="headline">
            学习人格列表
          </Typography>

          {isLoading ? <Typography tone="secondary">加载中…</Typography> : null}

          {profiles.length === 0 && !isLoading ? (
            <Typography tone="secondary">暂无学习人格</Typography>
          ) : (
            <div className="space-y-3">
              {profiles.map((p) => (
                <Button
                  key={p.id}
                  variant="secondary"
                  className="w-full justify-between"
                  onClick={() => {
                    setCurrentProfileId(p.id);
                    navigate('/', { replace: true });
                  }}
                >
                  <span>{p.name}</span>
                  <span className="text-secondary">{p.type === 'adult' ? '成人' : '儿童'}</span>
                </Button>
              ))}
            </div>
          )}
        </Card>

        <Card variant="glassThick" className="space-y-4">
          <Typography as="h2" variant="headline">
            创建学习人格
          </Typography>

          <div className="space-y-3">
            <label className="block space-y-1">
              <Typography as="div" variant="caption" tone="secondary">
                名称
              </Typography>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-[50px] w-full rounded-2xl border border-white/20 bg-surface/60 px-4 text-primary outline-none focus:border-blue-500"
              />
            </label>

            <label className="block space-y-1">
              <Typography as="div" variant="caption" tone="secondary">
                类型
              </Typography>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ProfileType)}
                className="h-[50px] w-full rounded-2xl border border-white/20 bg-surface/60 px-4 text-primary outline-none focus:border-blue-500"
              >
                <option value="adult">成人</option>
                <option value="child">儿童</option>
              </select>
            </label>

            <Button
              variant="primary"
              className="w-full"
              disabled={!canCreate}
              onClick={() => {
                void (async () => {
                  setError(null);
                  try {
                    const created = await createProfile(name.trim(), type);
                    setCurrentProfileId(created.id);
                    navigate('/', { replace: true });
                  } catch (e) {
                    console.error(e);
                    setError('创建失败');
                  }
                })();
              }}
            >
              创建
            </Button>

            {error ? <Typography tone="secondary">{error}</Typography> : null}
          </div>
        </Card>
      </div>
    </div>
  );
}
