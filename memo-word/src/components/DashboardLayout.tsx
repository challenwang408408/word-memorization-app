import React from 'react';
import { Settings, User } from 'lucide-react';
import { Typography } from './Typography';
import { Button } from './Button';

interface DashboardHeaderProps {
  profileName: string;
  onProfileClick: () => void;
  onSettingsClick: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  profileName,
  onProfileClick,
  onSettingsClick,
}) => {
  return (
    <header className="flex items-center justify-between py-6 px-4 md:px-0">
      <div 
        className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
        onClick={onProfileClick}
      >
        <div className="w-8 h-8 rounded-full bg-brand-adult/10 flex items-center justify-center text-brand-adult">
          <User size={18} />
        </div>
        <Typography variant="h2" className="text-base font-medium">
          {profileName}
        </Typography>
      </div>
      
      <Button variant="ghost" size="sm" onClick={onSettingsClick} aria-label="设置">
        <Settings size={20} />
      </Button>
    </header>
  );
};

export const DashboardLayout: React.FC<{ children: React.ReactNode; headerProps: DashboardHeaderProps }> = ({
  children,
  headerProps
}) => {
  return (
    <>
      <DashboardHeader {...headerProps} />
      <main className="flex-1 px-4 md:px-0 pb-10">
        {children}
      </main>
    </>
  );
};
