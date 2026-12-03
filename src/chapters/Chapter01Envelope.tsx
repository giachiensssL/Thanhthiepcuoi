import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { WEDDING_DATA } from '../data/weddingData';
import { ScallopedSongHyMedallion } from '../components/Ornaments';

interface Chapter01EnvelopeProps {
  guestName: string;
  isOpen: boolean;
  onStartOpen?: () => void;
  onOpenComplete: () => void;
}

interface GoldParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
}

/** Shared full-viewport antique lotus & crane parchment envelope artwork rendered inside each half-door */
const CoverArtworkLayer: React.FC<{ guestName: string; side: 'left' | 'right' }> = ({
  guestName,
  side,
}) => (
  <div
    className={`relative flex h-full w-[200%] shrink-0 items-center justify-center overflow-hidden bg-[#E5D6B2] p-0 sm:px-6 sm:py-6 ${
      side === 'right' ? '-ml-[100%]' : ''
    }`}
  >
    {/* Warm silk backdrop gradient behind the vintage envelope sheet (visible around desktop card) */}
    <div
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(250,240,214,0.65)_0%,rgba(229,214,178,0.45)_62%,rgba(196,174,132,0.45)_100%)]"
      aria-hidden="true"
    />
    <div className="paper-grain pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

    {/* Full-bleed edge-to-edge on mobile (736:1583); proportioned 736:1103 framed sheet on tablet/desktop */}
    <div className="relative h-full w-full overflow-hidden sm:h-auto sm:aspect-[736/1103] sm:w-[min(92vw,calc(90dvh*0.6673))] sm:max-w-[540px] sm:border sm:border-[#B08B42]/45 sm:shadow-[0_20px_50px_rgba(73,48,35,0.18)]">
      {/* Mobile full-screen artwork (lotus stays in bottom ~28%, borders intact) */}
      <img
        src="/images/hoavanphongthu-mobile.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center sm:hidden"
      />
      {/* Tablet / Desktop artwork */}
      <img
        src="/images/hoavanphongthu.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-fill sm:block"
      />

      {/* Safe upper-middle zone strictly above the top pink lotus bud (mobile 10%->67%, desktop 9%->58%) */}
      <div className="absolute inset-x-[9%] top-[10%] bottom-[33%] z-10 flex flex-col items-center justify-center text-center sm:top-[9%] sm:bottom-[42%]">
        {/* Scalloped Circular Song Hỷ (囍) Crest */}
        <ScallopedSongHyMedallion className="h-28 w-28 shrink-0 drop-shadow-[0_8px_18px_rgba(73,48,35,0.18)] sm:h-28 sm:w-28" />

        {/* Flowing "Wedding Invitation" script */}
        <p
          style={{ fontFamily: 'var(--font-invite-script)' }}
          className="mt-2.5 text-4xl leading-[1.03] text-[#8F1728] drop-shadow-[0_2px_8px_rgba(248,233,200,0.95)] sm:text-4xl"
        >
          Wedding
          <span className="-mt-0.5 block">Invitation</span>
        </p>

        {guestName && (
          <div className="mt-3.5 flex max-w-full flex-col items-center sm:mt-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#9B783B] sm:w-10" />
              <span className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#5D4334] uppercase sm:tracking-[0.28em]">
                Trân trọng kính mời
              </span>
              <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#9B783B] sm:w-10" />
            </div>
            <p className="mt-1.5 max-w-full break-words font-display text-3xl leading-tight font-bold tracking-[0.05em] text-[#8F1728] drop-shadow-[0_2px_10px_rgba(255,253,248,0.95)] sm:text-3xl">
              {guestName}
            </p>
            <div className="mt-1.5 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#9B783B] to-transparent sm:w-28" />
          </div>
        )}

        <p className="mt-3 font-serif text-xs font-medium italic tracking-[0.06em] text-[#5D4334] drop-shadow-[0_1px_4px_rgba(248,233,200,0.95)] sm:mt-2.5">
          {WEDDING_DATA.brand.tagline}
        </p>
      </div>
    </div>
  </div>
);

export const Chapter01Envelope: React.FC<Chapter01EnvelopeProps> = ({
  guestName,
  isOpen,
  onStartOpen,
  onOpenComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [opening, setOpening] = useState(false);

  // Subtle entrance when mounted / replayed
  useEffect(() => {
    if (isOpen) return;

    const ctx = gsap.context(() => {
      gsap.set([leftDoorRef.current, rightDoorRef.current], { xPercent: 0, opacity: 1 });
      gsap.set(seamGlowRef.current, { opacity: 0, scaleY: 0.4 });

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isOpen]);

  // Gold sparkle burst along the center split seam on open
  const triggerCenterSplitSparkles = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    const c = canvas.getContext('2d');
    if (!c) return;
    c.scale(window.devicePixelRatio, window.devicePixelRatio);

    const cx = rect.width / 2;
    const particles: GoldParticle[] = Array.from({ length: 64 }, () => {
      const y = rect.height * (0.15 + Math.random() * 0.7);
      const dir = Math.random() < 0.5 ? -1 : 1;
      return {
        x: cx + (Math.random() - 0.5) * 10,
        y,
        vx: dir * (0.9 + Math.random() * 3.8),
        vy: (Math.random() - 0.5) * 1.4,
        size: 1.4 + Math.random() * 3.0,
        alpha: 0.95,
        decay: 0.014 + Math.random() * 0.015,
      };
    });

    let rafId = 0;
    const tick = () => {
      c.clearRect(0, 0, rect.width, rect.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha > 0) {
          alive = true;
          c.beginPath();
          c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          c.fillStyle = `rgba(236, 213, 164, ${Math.max(0, p.alpha)})`;
          c.fill();
        }
      }
      if (alive) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    window.setTimeout(() => window.cancelAnimationFrame(rafId), 1600);
  };

  // Center-Split Sliding Doors Animation: pulls apart left & right from the center
  const handleOpenEnvelope = () => {
    if (opening || isOpen) return;
    setOpening(true);
    onStartOpen?.();
    triggerCenterSplitSparkles();

    const tl = gsap.timeline({
      onComplete: () => {
        setOpening(false);
        onOpenComplete();
      },
    });

    tl.to(seamGlowRef.current, {
      opacity: 0.9,
      scaleY: 1,
      duration: 0.25,
      ease: 'power2.out',
    })
      .to(
        leftDoorRef.current,
        {
          xPercent: -103,
          duration: 1.15,
          ease: 'power3.inOut',
        },
        '-=0.05',
      )
      .to(
        rightDoorRef.current,
        {
          xPercent: 103,
          duration: 1.15,
          ease: 'power3.inOut',
        },
        '<',
      )
      .to(
        seamGlowRef.current,
        { opacity: 0, duration: 0.45, ease: 'power2.out' },
        '-=0.4',
      );
  };

  if (isOpen) return null;

  return (
    <section
      id="chapter-01"
      ref={containerRef}
      aria-label="Chương 01: Phong thư hỷ sự"
      className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden"
    >
      {/* Left Sliding Door (seamless before opening; no center line or drop shadow) */}
      <div
        ref={leftDoorRef}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
      >
        <CoverArtworkLayer guestName={guestName} side="left" />
      </div>

      {/* Right Sliding Door (seamless before opening; no center line or drop shadow) */}
      <div
        ref={rightDoorRef}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
      >
        <CoverArtworkLayer guestName={guestName} side="right" />
      </div>

      {/* Center Seam Golden Light Line (hidden until user clicks to open) */}
      <div
        ref={seamGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-3 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#ECD5A4] to-transparent opacity-0 blur-[3px]"
      />

      {/* Gold Sparkle Canvas Overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      />

      {/* Full-cover / Medallion Click Target to Open Envelope */}
      <button
        type="button"
        onClick={handleOpenEnvelope}
        disabled={opening}
        aria-label="Chạm để mở phong thư cưới"
        className="absolute inset-0 z-30 cursor-pointer bg-transparent focus:outline-none"
      />
    </section>
  );
};
