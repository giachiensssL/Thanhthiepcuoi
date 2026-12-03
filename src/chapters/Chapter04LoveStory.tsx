import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEDDING_DATA } from '../data/weddingData';
import { BotanicalFloralArch } from '../components/lovestory/BotanicalDecoration';
import { LoveStoryHeader } from '../components/lovestory/LoveStoryHeader';
import { TimelineSection } from '../components/lovestory/TimelineSection';
import { FinalWeddingMemory } from '../components/lovestory/FinalWeddingMemory';
import { LoveStoryNavigation } from '../components/lovestory/LoveStoryNavigation';
import { FullscreenPhotoViewer, type ViewerPhotoItem } from '../components/FullscreenPhotoViewer';

gsap.registerPlugin(ScrollTrigger);

interface Chapter04LoveStoryProps {
  onContinueWeddingDay?: () => void;
}

export const Chapter04LoveStory: React.FC<Chapter04LoveStoryProps> = ({
  onContinueWeddingDay,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // All Screen 04 photographs (4 milestones + 1 final heart wedding photo)
  const storyViewerItems: ViewerPhotoItem[] = useMemo(
    () => [
      ...WEDDING_DATA.loveStory.milestones.map((m) => ({
        id: m.id,
        src: m.image,
        alt: m.imageAlt,
        caption: `${m.year} · ${m.viTitle} — ${m.narrative}`,
      })),
      {
        id: 'ms-final-heart',
        src: WEDDING_DATA.loveStory.finalMemory.image,
        alt: WEDDING_DATA.loveStory.finalMemory.imageAlt,
        caption: `${WEDDING_DATA.loveStory.finalMemory.enTitle} · ${WEDDING_DATA.loveStory.finalMemory.date}`,
      },
    ],
    [],
  );

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // A & B. Botanical Arch + Ivory Poster gentle entrance
        if (archRef.current) {
          gsap.fromTo(
            archRef.current,
            { opacity: 0, y: -16 },
            {
              opacity: 1,
              y: 0,
              duration: 1.0,
              ease: 'power2.out',
              scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
            },
          );
        }

        if (posterRef.current) {
          gsap.fromTo(
            posterRef.current,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: posterRef.current, start: 'top 82%', once: true },
            },
          );
        }

        // C. Center timeline thread drawing downward on scroll
        if (lineFillRef.current) {
          gsap.fromTo(
            lineFillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.story-poster-timeline-scope',
                start: 'top 62%',
                end: 'bottom 78%',
                scrub: true,
              },
            },
          );
        }

        // D. Sequential milestone reveals
        const items = gsap.utils.toArray<HTMLElement>('.story-milestone-item');
        items.forEach((item, index) => {
          const media = item.querySelector('.story-media');
          const text = item.querySelector('.story-text');
          const dot = item.querySelector('.story-dot');
          const isEven = index % 2 === 0;

          if (dot) {
            gsap.fromTo(
              dot,
              { scale: 0, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.4,
                ease: 'back.out(1.7)',
                scrollTrigger: { trigger: item, start: 'top 78%', once: true },
              },
            );
          }
          if (media) {
            gsap.fromTo(
              media,
              { x: isEven ? -18 : 18, opacity: 0, scale: 0.97 },
              {
                x: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: item, start: 'top 80%', once: true },
              },
            );
          }
          if (text) {
            gsap.fromTo(
              text,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                delay: 0.08,
                ease: 'power2.out',
                scrollTrigger: { trigger: item, start: 'top 80%', once: true },
              },
            );
          }
        });

        // E. Final Heart Reveal
        gsap.fromTo(
          '.final-heart-frame',
          { scale: 0.86, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.final-heart-block', start: 'top 80%', once: true },
          },
        );
        gsap.fromTo(
          '.final-heart-text',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.final-heart-block', start: 'top 80%', once: true },
          },
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleContinue = () => {
    if (onContinueWeddingDay) {
      onContinueWeddingDay();
    } else {
      document.getElementById('chapter-05')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="chapter-04"
      ref={sectionRef}
      aria-label="Chương 04: Câu chuyện tình yêu"
      className="paper-grain relative overflow-hidden bg-gradient-to-b from-[#E9DFD0] via-[#F7F3EA] to-[#E9DFD0] px-3 py-14 sm:px-8 sm:py-24"
    >
      {/* Surrounding Botanical Floral Arch Frame (consistent on both mobile & desktop) */}
      <div className="relative mx-auto max-w-[1040px] pt-10 sm:pt-16 md:pt-20">
        <div
          ref={archRef}
          className="pointer-events-none absolute -top-1 right-0 left-0 z-0 flex justify-center sm:-top-6"
        >
          <BotanicalFloralArch className="h-auto w-full max-w-[1040px]" />
        </div>

        {/* Central Warm Ivory Scrapbook Poster (unified editorial column across mobile & desktop) */}
        <div
          ref={posterRef}
          className="story-poster-timeline-scope paper-grain relative z-10 mx-auto max-w-[740px] border border-[#D8C7B3] bg-[#F7F3EA] px-3.5 pt-8 pb-10 shadow-[0_24px_64px_rgba(117,96,82,0.16)] sm:px-10 sm:pt-14 sm:pb-16"
        >
          {/* Inner delicate champagne-gold hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border border-[#C5A779]/35 sm:inset-4"
          />

          <div className="relative z-10">
            {/* Section A: Romantic Introduction */}
            <LoveStoryHeader />

            {/* Section B: Chronological Scrapbook Timeline */}
            <TimelineSection
              milestones={WEDDING_DATA.loveStory.milestones}
              lineFillRef={lineFillRef}
              onSelectPhoto={(idx) => setViewerIndex(idx)}
            />

            {/* Section C: Final Heart-Shaped Wedding Memory */}
            <FinalWeddingMemory onOpenHeartPhoto={() => setViewerIndex(4)} />

            {/* Next-Chapter Editorial Navigation */}
            <LoveStoryNavigation onContinue={handleContinue} />
          </div>
        </div>
      </div>

      {/* Screen 04 Interactive Fullscreen Viewer (Swipe + Pinch Zoom) */}
      <FullscreenPhotoViewer
        photos={storyViewerItems}
        activeIndex={viewerIndex}
        onChangeIndex={setViewerIndex}
      />
    </section>
  );
};
