import React from 'react';
import type { LoveMilestone } from '../../data/weddingData';
import { BotanicalSprig } from './BotanicalDecoration';
import { MemoryPhoto } from './MemoryPhoto';

interface TimelineMilestoneProps {
  milestone: LoveMilestone;
  index: number;
  onSelectPhoto: (index: number) => void;
}

export const TimelineMilestone: React.FC<TimelineMilestoneProps> = ({
  milestone,
  index,
  onSelectPhoto,
}) => {
  const isReversed = index % 2 === 1;

  return (
    <article className="story-milestone-item relative grid grid-cols-12 items-center gap-x-2 sm:gap-x-0">
      {/* Center Botanical Gold Marker Node (always centered across all devices) */}
      <div
        className="story-dot absolute top-1/2 left-1/2 z-10 flex h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C5A779] bg-[#F7F3EA] shadow-xs sm:h-4 sm:w-4"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#536453]" />
      </div>

      {/* Horizontal connector tick meeting the central vertical line on all devices */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 h-[1px] w-4 bg-[#C5A779]/80 sm:w-10 ${
          isReversed ? 'left-1/2' : 'right-1/2'
        }`}
      />

      {/* Scrapbook Photo Column */}
      <div
        className={`story-media relative col-span-5 ${
          isReversed ? 'col-start-8 order-2 pl-1 sm:pl-4' : 'col-start-1 order-1 pr-1 sm:pr-4'
        }`}
      >
        <BotanicalSprig
          flip={isReversed}
          className={`absolute -bottom-3 z-0 h-8 w-8 opacity-75 sm:-bottom-5 sm:h-12 sm:w-12 ${
            isReversed ? '-right-2 sm:-right-3' : '-left-2 sm:-left-3'
          }`}
        />
        <div className="relative z-10">
          <MemoryPhoto
            src={milestone.image}
            alt={milestone.imageAlt}
            objectPosition={milestone.objectPosition}
            caption={`${milestone.year} · ${milestone.viTitle}`}
            onOpen={() => onSelectPhoto(index)}
          />
        </div>
      </div>

      {/* Editorial Narrative Column */}
      <div
        className={`story-text col-span-5 ${
          isReversed
            ? 'col-start-1 order-1 pr-1.5 text-right sm:pr-8'
            : 'col-start-8 order-2 pl-1.5 text-left sm:pl-8'
        }`}
      >
        <p className="font-display text-xl font-semibold tracking-[0.1em] text-[#536453] sm:text-3xl sm:tracking-[0.14em]">
          {milestone.year}
        </p>
        <p className="mt-0.5 font-display text-[9px] font-medium tracking-[0.16em] text-[#C5A779] uppercase sm:mt-1 sm:text-[11px] sm:tracking-[0.22em]">
          {milestone.enTitle}
        </p>
        <h3 className="mt-1 font-display text-xs font-semibold leading-snug tracking-[0.04em] text-[#756052] uppercase sm:mt-1.5 sm:text-xl sm:tracking-[0.06em]">
          {milestone.viTitle}
        </h3>
        <p className="mt-0.5 text-[10px] italic text-[#899783] sm:text-[11px]">{milestone.location}</p>
        <p className="mt-2 font-sans text-[11px] leading-[1.48] text-[#756052]/95 sm:mt-3 sm:text-sm sm:leading-relaxed">
          “{milestone.narrative}”
        </p>
      </div>
    </article>
  );
};

interface TimelineSectionProps {
  milestones: LoveMilestone[];
  lineFillRef: React.RefObject<HTMLDivElement | null>;
  onSelectPhoto: (index: number) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  milestones,
  lineFillRef,
  onSelectPhoto,
}) => {
  return (
    <div className="relative mt-10 sm:mt-16">
      {/* Static center guide hairline across all screen sizes */}
      <div
        className="absolute top-0 bottom-0 left-1/2 w-[1px] -translate-x-1/2 bg-[#D8C7B3]/60"
        aria-hidden="true"
      />
      {/* Progressive GSAP Champagne-Gold Thread drawn downward on scroll */}
      <div
        ref={lineFillRef}
        className="absolute top-0 bottom-0 left-1/2 w-[1.5px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#C5A779] via-[#899783] to-[#C5A779]"
        aria-hidden="true"
      />

      <div className="space-y-12 sm:space-y-20">
        {milestones.map((ms, idx) => (
          <TimelineMilestone
            key={ms.id}
            milestone={ms}
            index={idx}
            onSelectPhoto={onSelectPhoto}
          />
        ))}
      </div>
    </div>
  );
};
