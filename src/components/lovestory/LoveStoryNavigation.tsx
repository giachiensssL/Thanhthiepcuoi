import React from 'react';
import { ArrowDown } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';

interface LoveStoryNavigationProps {
  onContinue: () => void;
}

export const LoveStoryNavigation: React.FC<LoveStoryNavigationProps> = ({ onContinue }) => {
  return (
    <div className="mt-14 flex flex-col items-center border-t border-[#D8C7B3]/70 pt-10 text-center">
      <button
        type="button"
        onClick={onContinue}
        className="group inline-flex items-center gap-2.5 border border-[#C5A779] bg-[#F7F3EA] px-7 py-3 font-sans text-xs font-medium tracking-[0.22em] text-[#536453] uppercase transition-all duration-300 hover:border-[#536453] hover:bg-[#536453] hover:text-[#F7F3EA]"
      >
        <span>{WEDDING_DATA.loveStory.nextCta}</span>
        <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
      </button>
      <p className="mt-2.5 font-sans text-xs text-[#756052]/85">
        {WEDDING_DATA.loveStory.nextSupportText}
      </p>
    </div>
  );
};
