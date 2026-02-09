import React, { useEffect, useState } from 'react';
import { User, Plus } from 'lucide-react';
import { useProfileStore } from '../../store/useProfileStore';
import type { Profile } from '../../types';
import { Button } from '../../components/design/Button';
import { Typography } from '../../components/design/Typography';
import { Card } from '../../components/design/Card';
import { MotionWrapper } from '../../components/design/MotionWrapper';

interface ProfileSelectorProps {
  onSelect: (profile: Profile) => void;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({ onSelect }) => {
  const { fetchAllProfiles, createProfile } = useProfileStore();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<'adult' | 'child'>('adult');

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    const all = await fetchAllProfiles();
    setProfiles(all);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    
    await createProfile(newName, newType);
    await loadProfiles();
    setIsCreating(false);
    setNewName('');
  };

  if (isCreating) {
    return (
      <MotionWrapper animation="scale-in" className="space-y-4">
        <Typography variant="h2" className="mb-4 text-center">创建新档案</Typography>
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">名称</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl focus:ring-2 focus:ring-brand-adult focus:outline-none backdrop-blur-sm"
              placeholder="输入名称..."
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-3">类型</label>
            <div className="grid grid-cols-2 gap-4">
              <label className={`
                flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all
                ${newType === 'adult' ? 'border-brand-adult bg-brand-adult/10' : 'border-transparent bg-white/40'}
              `}>
                <input
                  type="radio"
                  className="hidden"
                  checked={newType === 'adult'}
                  onChange={() => setNewType('adult')}
                />
                <span className="font-medium">成人</span>
              </label>
              <label className={`
                flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all
                ${newType === 'child' ? 'border-brand-child bg-brand-child/10' : 'border-transparent bg-white/40'}
              `}>
                <input
                  type="radio"
                  className="hidden"
                  checked={newType === 'child'}
                  onChange={() => setNewType('child')}
                />
                <span className="font-medium">儿童</span>
              </label>
            </div>
          </div>
          <div className="flex space-x-3 pt-4">
            <Button type="submit" disabled={!newName.trim()} className="flex-1">创建</Button>
            <Button type="button" variant="ghost" onClick={() => setIsCreating(false)} className="flex-1">取消</Button>
          </div>
        </form>
      </MotionWrapper>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 max-h-[60vh] overflow-y-auto pr-1">
        {profiles.map((profile) => (
          <Card
            key={profile.id}
            variant="regular"
            interactive
            onClick={() => onSelect(profile)}
            className="flex items-center p-4 border border-white/40 hover:border-brand-adult/30"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 shadow-inner ${
              profile.type === 'adult' ? 'bg-gradient-to-br from-brand-adult/20 to-brand-adult/5 text-brand-adult' : 'bg-gradient-to-br from-brand-child/20 to-brand-child/5 text-brand-child'
            }`}>
              <User size={24} />
            </div>
            <div>
              <Typography variant="h2" className="text-base">{profile.name}</Typography>
              <Typography variant="caption">{profile.type === 'adult' ? '成人模式' : '儿童模式'}</Typography>
            </div>
          </Card>
        ))}
      </div>
      
      <Button 
        variant="ghost" 
        className="w-full border-dashed border-2 border-gray-300/50 hover:border-brand-adult/50 hover:bg-white/30"
        onClick={() => setIsCreating(true)}
      >
        <Plus size={20} className="mr-2" />
        新建档案
      </Button>
    </div>
  );
};
