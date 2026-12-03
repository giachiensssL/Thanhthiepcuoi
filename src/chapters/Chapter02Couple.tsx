import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  FloralDivider,
  FloatingPetals,
  SideBotanicalFloral,
} from '../components/Ornaments';

gsap.registerPlugin(ScrollTrigger);

interface Chapter02CoupleProps {
  envelopeOpened: boolean;
  onExploreMemories: () => void;
}

export const Chapter02Couple: React.FC<Chapter02CoupleProps> = ({
  envelopeOpened,
  onExploreMemories,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const photoImgRef = useRef<HTMLImageElement>(null);
  const brideRef = useRef<HTMLHeadingElement>(null);
  const ampRef = useRef<HTMLSpanElement>(null);
  const groomRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!envelopeOpened) return;

    const ctx = gsap.context(() => {
      // Transition 01 Reveal: Cinematic mask reveal + sequential typography (zero blank delay)
      gsap.set(photoWrapRef.current, { clipPath: 'inset(8% 6% 8% 6% round 999px 999px 0 0)', opacity: 1 });
      gsap.set(brideRef.current, { y: 14, opacity: 0 });
      gsap.set(ampRef.current, { scale: 0.75, opacity: 0 });
      gsap.set(groomRef.current, { y: 14, opacity: 0 });
      gsap.set(metaRef.current, { y: 12, opacity: 0 });

      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      introTl
        .to(photoWrapRef.current, {
          clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0px 0px)',
          duration: 0.8,
          ease: 'power2.out',
        })
        .to(brideRef.current, { y: 0, opacity: 1, duration: 0.55 }, '-=0.65')
        .to(ampRef.current, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.4)' }, '-=0.4')
        .to(groomRef.current, { y: 0, opacity: 1, duration: 0.55 }, '-=0.35')
        .to(metaRef.current, { y: 0, opacity: 1, duration: 0.55 }, '-=0.35');

      // Subtle parallax on scroll (and gentle zoom bridge for Transition 02)
      gsap.to(photoImgRef.current, {
        yPercent: 10,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [envelopeOpened]);

  return (
    <section
      id="chapter-02"
      ref={sectionRef}
      aria-label="Chương 02: Giới thiệu cô dâu chú rể"
      className="ivory-silk-texture paper-grain relative overflow-hidden px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-14"
    >
      {/* Gentle drifting peach petals */}
      <FloatingPetals count={7} tone="light" />

      {/* Left & Right Botanical Floral & Leaf Garlands filling outer sides */}
      <SideBotanicalFloral className="pointer-events-none absolute top-4 -left-10 z-0 h-[310px] w-[160px] opacity-85 sm:top-6 sm:-left-6 sm:h-[440px] sm:w-[230px] md:left-0 lg:left-6 lg:h-[500px] lg:w-[260px]" />
      <SideBotanicalFloral
        flip
        className="pointer-events-none absolute top-4 -right-10 z-0 h-[310px] w-[160px] opacity-85 sm:top-6 sm:-right-6 sm:h-[440px] sm:w-[230px] md:right-0 lg:right-6 lg:h-[500px] lg:w-[260px]"
      />

      {/* Lower subtle corner botanical foliage on tablet/desktop */}
      <SideBotanicalFloral className="pointer-events-none absolute bottom-12 -left-12 z-0 hidden h-[340px] w-[180px] rotate-12 opacity-45 md:block lg:left-2" />
      <SideBotanicalFloral
        flip
        className="pointer-events-none absolute -right-12 bottom-12 z-0 hidden h-[340px] w-[180px] -rotate-12 opacity-45 md:block lg:right-2"
      />

      <div className="relative z-10 mx-auto flex max-w-[740px] flex-col items-center text-center">
        {/* Top: Arch-framed Fine Art Hero Portrait + Side Floral Accents */}
        <div className="relative flex w-full items-center justify-center">
          {/* Inner floral tendrils hugging the gold arch on medium/wide screens */}
          <SideBotanicalFloral className="pointer-events-none absolute top-6 left-0 z-0 hidden h-[380px] w-[195px] opacity-80 sm:block md:left-2" />
          <SideBotanicalFloral
            flip
            className="pointer-events-none absolute top-6 right-0 z-0 hidden h-[380px] w-[195px] opacity-80 sm:block md:right-2"
          />

          <div className="relative z-10 w-full max-w-[300px] sm:max-w-[380px] md:max-w-[420px]">
            <div className="relative mx-auto">
              {/* Outer antique gold hairline arch */}
              <div
                className="pointer-events-none absolute -inset-2.5 rounded-t-full border border-[#D8B36A]/55 sm:-inset-3"
                aria-hidden="true"
              />
              <div
                ref={photoWrapRef}
                className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-[#D8B36A]/70 bg-[#EADBC0] shadow-[0_24px_60px_rgba(73,48,35,0.16)]"
              >
                <img
                  ref={photoImgRef}
                  src={WEDDING_DATA.couple.heroImage}
                  alt={WEDDING_DATA.couple.heroAlt}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#493023]/20 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Fine Art Editorial Couple Typography */}
        <div className="mt-9 w-full text-center sm:mt-11">
          <p className="font-display text-[11px] font-medium tracking-[0.32em] text-[#8F1728] uppercase sm:text-sm">
            WE ARE GETTING MARRIED
          </p>

          <p className="mt-1.5 font-sans text-[10px] tracking-[0.2em] text-[#6F5140] uppercase sm:text-[11px]">
            {WEDDING_DATA.brand.concept}
          </p>

          <div className="mx-auto mt-6 max-w-md space-y-1 sm:mt-8">
            <h2
              ref={brideRef}
              className="font-script text-5xl leading-[1.18] text-[#9E2E3C] sm:text-6xl md:text-7xl"
            >
              {WEDDING_DATA.couple.groom.shortName}
            </h2>

            <div className="py-0.5 sm:py-1">
              <span
                ref={ampRef}
                className="inline-block font-display text-3xl font-bold italic text-[#9E2E3C] sm:text-5xl"
              >
                &amp;
              </span>
            </div>

            <h2
              ref={groomRef}
              className="font-script text-5xl leading-[1.18] text-[#9E2E3C] sm:text-6xl md:text-7xl"
            >
              {WEDDING_DATA.couple.bride.shortName}
            </h2>
          </div>

          <div ref={metaRef} className="mt-7 space-y-5 sm:mt-8">
            <FloralDivider
              className="mx-auto h-6 w-48 sm:w-52"
              color="#D8B36A"
              accent="#E9A6A0"
            />

            <blockquote className="mx-auto max-w-md font-serif text-sm italic leading-relaxed text-[#493023]/90 sm:text-lg">
              “{WEDDING_DATA.couple.quote}”
            </blockquote>

            <div className="inline-flex items-center gap-3 border-y border-[#D8B36A]/55 px-3 py-2.5 sm:gap-4 sm:px-4">
              <span className="whitespace-nowrap font-display text-[11px] tracking-[0.22em] text-[#8F1728] uppercase sm:text-xs sm:tracking-[0.25em]">
                SAVE THE DATE
              </span>
              <span className="h-3 w-[1px] shrink-0 bg-[#D8B36A]" aria-hidden="true" />
              <span className="whitespace-nowrap font-display text-base font-semibold tracking-[0.14em] text-[#493023] sm:text-lg sm:tracking-[0.16em]">
                {WEDDING_DATA.ceremony.displayDate}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onExploreMemories}
                className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#8F1728] uppercase transition-colors hover:text-[#493023]"
              >
                <span>Khám phá Album Kỷ Niệm</span>
                <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Transition 02 Golden Thread Connector */}
      <div
        className="pointer-events-none mx-auto mt-6 flex flex-col items-center opacity-75"
        aria-hidden="true"
      >
        <div className="h-6 w-[1px] bg-gradient-to-b from-[#D8B36A] to-transparent" />
      </div>
    </section>
  );
};
