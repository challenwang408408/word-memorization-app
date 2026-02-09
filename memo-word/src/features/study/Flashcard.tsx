import React from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import type { Word, Profile } from '../../types';
import { Card } from '../../components/design/Card';
import { Typography } from '../../components/design/Typography';
import { Button } from '../../components/design/Button';
import { cn } from '../../utils/cn';

interface FlashcardProps {
  word: Word;
  profile: Profile;
  isFlipped: boolean;
  onFlip: () => void;
  onPlayAudio?: () => void;
  onAiAssist?: () => void;
}

export const Flashcard: React.FC<FlashcardProps> = ({
  word,
  profile,
  isFlipped,
  onFlip,
  onPlayAudio,
  onAiAssist,
}) => {
  const isChild = profile.type === 'child';

  return (
    <div className="w-full h-[60vh] perspective-1000 relative">
      <div 
        className={cn(
          "w-full h-full relative preserve-3d transition-transform duration-500",
          isFlipped ? "rotate-y-180" : ""
        )}
        onClick={!isFlipped ? onFlip : undefined}
      >
        <Card 
          variant="regular"
          className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 cursor-pointer shadow-xl border-white/40"
        >
          <div className="text-center space-y-8">
            <Typography variant="hero" className={cn(isChild && "text-7xl", "drop-shadow-sm")}>
              {word.spelling}
            </Typography>
            
            <div className="flex items-center justify-center space-x-3 text-text-secondary">
              <Typography variant="h2" className="font-mono opacity-60">
                {word.phonetic}
              </Typography>
              <Button 
                variant="icon" 
                className="bg-black/5 hover:bg-black/10"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlayAudio?.();
                }}
              >
                <Volume2 size={24} />
              </Button>
            </div>

            <div className="absolute bottom-10 text-text-secondary text-sm animate-pulse-slow">
              <span className="bg-black/5 px-3 py-1 rounded-full text-xs uppercase tracking-widest">点击翻转</span>
            </div>
          </div>
        </Card>

        <Card 
          variant="thick"
          className="absolute inset-0 backface-hidden rotate-y-180 overflow-y-auto p-8 flex flex-col shadow-xl border-white/50"
        >
           <div className="text-center mb-8 pb-4 border-b border-black/5">
             <Typography variant="h1" className="text-brand-adult">{word.spelling}</Typography>
           </div>

           <div className="space-y-6 flex-1 text-left">
             <div className="space-y-4">
               {word.definitions.map((def, idx) => (
                 <div key={idx} className="space-y-2">
                   <div className="flex items-baseline space-x-3">
                     <span className="text-sm font-bold text-brand-adult bg-brand-adult/10 px-2 py-1 rounded-md">
                       {def.pos}
                     </span>
                     <span className="text-xl font-medium text-text-primary">
                       {def.cn}
                     </span>
                   </div>
                   {!isChild && def.en && (
                     <div className="text-text-secondary text-base italic pl-3 border-l-2 border-brand-adult/20 ml-1">
                       {def.en}
                     </div>
                   )}
                 </div>
               ))}
             </div>

             <div className="space-y-4">
               {word.examples.map((ex, idx) => (
                 <div key={idx} className="bg-white/40 p-5 rounded-xl space-y-2 border border-white/40">
                   <div className="text-text-primary font-medium text-lg">
                     {isChild ? ex.en : (
                        <span dangerouslySetInnerHTML={{
                          __html: ex.en.replace(
                            new RegExp(`(${word.spelling})`, 'gi'), 
                            '<span class="text-brand-adult font-bold">$1</span>'
                          )
                        }} />
                     )}
                   </div>
                   <div className="text-text-secondary">
                     {ex.cn}
                   </div>
                 </div>
               ))}
             </div>
             
             {onAiAssist && (
               <div className="pt-6 flex justify-center">
                 <Button 
                   glass
                   variant="ghost" 
                   size="sm" 
                   className="text-brand-ai hover:text-brand-ai hover:bg-brand-ai/10 space-x-2 border-brand-ai/20"
                   onClick={onAiAssist}
                 >
                   <Sparkles size={18} />
                   <span>AI助手：简单解释</span>
                 </Button>
               </div>
             )}
           </div>
        </Card>
      </div>
    </div>
  );
};
