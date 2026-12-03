import React from 'react';
import { WEDDING_DATA } from '../../data/weddingData';
import { BotanicalSprig } from './BotanicalDecoration';

interface FinalWeddingMemoryProps {
  onOpenHeartPhoto: () => void;
}

export const FinalWeddingMemory: React.FC<FinalWeddingMemoryProps> = ({ onOpenHeartPhoto }) => {
  const { finalMemory } = WEDDING_DATA.loveStory;

  return (
    <div className="final-heart-block relative mt-16 flex flex-col items-center pt-6 text-center sm:mt-20">
      {/* Connector line leading into heart */}
      <div className="mb-4 h-10 w-[1px] bg-[#C5A779]" aria-hidden="true" />

      {/* Botanical Sprigs flanking the Heart Portrait */}
      <div className="relative flex items-center justify-center">
        <BotanicalSprig className="absolute -bottom-3 -left-10 h-16 w-16 opacity-80 sm:-left-14" />
        <BotanicalSprig flip className="absolute -bottom-3 -right-10 h-16 w-16 opacity-80 sm:-right-14" />

        {/* Heart-Shaped Final Wedding Photograph with Champagne-Gold Border */}
        <button
          type="button"
          onClick={onOpenHeartPhoto}
          aria-label="Xem ảnh cưới trái tim toàn màn hình"
          className="final-heart-frame group relative h-56 w-60 cursor-pointer focus:outline-none sm:h-64 sm:w-72"
        >
          <svg
            viewBox="0 0 260 240"
            className="h-full w-full drop-shadow-[0_18px_36px_rgba(117,96,82,0.22)] transition-transform duration-500 group-hover:scale-[1.03]"
          >
            <defs>
              <clipPath id="hy-love-heart-clip">
                <path d="M130 222 C130 222, 18 150, 18 76 C18 36, 50 14, 84 14 C106 14, 122 26, 130 40 C138 26, 154 14, 176 14 C210 14, 242 36, 242 76 C242 150, 130 222, 130 222 Z" />
              </clipPath>
            </defs>

            {/* Clipped Photograph */}
            <image
              href={finalMemory.image}
              x="0"
              y="0"
              width="260"
              height="240"
              preserveAspectRatio="xMidYMin slice"
              clipPath="url(#hy-love-heart-clip)"
            />

            {/* Champagne-Gold Outer Heart Hairline */}
            <path
              d="M130 222 C130 222, 18 150, 18 76 C18 36, 50 14, 84 14 C106 14, 122 26, 130 40 C138 26, 154 14, 176 14 C210 14, 242 36, 242 76 C242 150, 130 222, 130 222 Z"
              fill="none"
              stroke="#C5A779"
              strokeWidth="2.5"
            />
          </svg>
        </button>
      </div>

      {/* HAPPILY EVER AFTER & Message */}
      <div className="final-heart-text mt-6 space-y-2">
        <p className="font-display text-2xl font-semibold tracking-[0.2em] text-[#536453] uppercase sm:text-3xl">
          {finalMemory.enTitle}
        </p>
        <p className="font-display text-base font-medium tracking-[0.22em] text-[#C5A779] sm:text-lg">
          {finalMemory.date}
        </p>
        <p className="pt-1 font-script text-4xl leading-tight text-[#756052] sm:text-5xl">
          {WEDDING_DATA.couple.groom.shortName} &amp; {WEDDING_DATA.couple.bride.shortName}
        </p>
        <p className="mx-auto max-w-md pt-2 font-sans text-xs leading-relaxed text-[#756052] sm:text-sm">
          “{finalMemory.message}”
        </p>
      </div>
    </div>
  );
};
