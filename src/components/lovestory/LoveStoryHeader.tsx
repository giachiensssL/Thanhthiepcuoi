import React from 'react';
import { WEDDING_DATA } from '../../data/weddingData';
import { BotanicalSprig } from './BotanicalDecoration';

export const LoveStoryHeader: React.FC = () => {
  return (
    <header className="love-story-header mx-auto max-w-xl text-center">
      <p className="font-display text-[11px] font-medium tracking-[0.34em] text-[#536453] uppercase sm:text-xs">
        CHAPTER IV · {WEDDING_DATA.loveStory.concept}
      </p>

      {/* Couple Names Header (matches central poster top) */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span className="font-script text-4xl leading-none text-[#756052] sm:text-5xl">
          {WEDDING_DATA.couple.groom.shortName}
        </span>
        <span className="font-display text-2xl italic text-[#C5A779] sm:text-3xl">&amp;</span>
        <span className="font-script text-4xl leading-none text-[#756052] sm:text-5xl">
          {WEDDING_DATA.couple.bride.shortName}
        </span>
      </div>

      {/* Main LOVE STORY heading */}
      <h2 className="mt-4 font-display text-4xl font-semibold tracking-[0.08em] text-[#536453] uppercase sm:text-5xl">
        {WEDDING_DATA.loveStory.enHeading}
      </h2>

      {/* Supporting romantic script */}
      <p
        style={{ fontFamily: 'var(--font-invite-script)' }}
        className="mt-2 text-2xl leading-snug text-[#C5A779] sm:text-3xl"
      >
        {WEDDING_DATA.loveStory.enSubline}
      </p>

      {/* Vietnamese supporting intro */}
      <p className="mx-auto mt-4 max-w-lg font-sans text-xs leading-relaxed text-[#756052] sm:text-sm">
        “{WEDDING_DATA.loveStory.intro}”
      </p>

      {/* Delicate botanical divider */}
      <div className="mt-6 flex items-center justify-center gap-3" aria-hidden="true">
        <span className="h-[1px] w-16 bg-[#C5A779]/60" />
        <BotanicalSprig className="h-8 w-8" />
        <span className="h-[1px] w-16 bg-[#C5A779]/60" />
      </div>
    </header>
  );
};
