import React from 'react';
import { Expand } from 'lucide-react';

interface MemoryPhotoProps {
  src: string;
  alt: string;
  objectPosition?: string;
  caption: string;
  onOpen: () => void;
}

/** Scrapbook-mounted photograph with torn/deckled ivory paper mount and tap-to-view action */
export const MemoryPhoto: React.FC<MemoryPhotoProps> = ({
  src,
  alt,
  objectPosition = '50% 18%',
  caption,
  onOpen,
}) => {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Xem ảnh kỷ niệm: ${caption}`}
      className="group relative block w-full cursor-pointer border border-[#D8C7B3] bg-[#F7F3EA] p-1 text-left shadow-[0_10px_24px_rgba(117,96,82,0.13)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(117,96,82,0.2)] focus:outline-none focus:ring-1 focus:ring-[#C5A779] sm:p-2"
    >
      {/* Subtle deckled-paper corner tape detail */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 left-1/2 h-2.5 w-8 -translate-x-1/2 -rotate-1 bg-[#E9DFD0]/90 opacity-85 shadow-xs sm:-top-2 sm:h-3.5 sm:w-12"
      />
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9DFD0]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute right-2 bottom-2 flex items-center gap-1 bg-[#F7F3EA]/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] text-[#536453] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Expand className="h-3 w-3" />
          Phóng to
        </span>
      </div>
    </button>
  );
};
