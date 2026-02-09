import React from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface StudyHeaderProps {
  onClose: () => void;
  progress?: {
    current: number;
    total: number;
  };
}

export const StudyHeader: React.FC<StudyHeaderProps> = ({
  onClose,
  progress
}) => {
  return (
    <header className="flex items-center justify-between py-4 px-4 md:px-0">
      <Button variant="ghost" size="icon" onClick={onClose} aria-label="结束学习">
        <X size={24} />
      </Button>
      
      {progress && (
        <div className="text-sm font-medium text-text-secondary font-mono">
          {progress.current} / {progress.total}
        </div>
      )}
      
      <div className="w-10" />
    </header>
  );
};

export const StudyLayout: React.FC<{ children: React.ReactNode; headerProps: StudyHeaderProps }> = ({
  children,
  headerProps
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      <StudyHeader {...headerProps} />
      <main className="flex-1 flex flex-col justify-center px-4 md:px-0 pb-20">
        {children}
      </main>
    </div>
  );
};
