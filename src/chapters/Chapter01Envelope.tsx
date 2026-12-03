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
    className={`relative h-full w-[200%] shrink-0 overflow-hidden bg-[#EADEBF] ${
      side === 'right' ? '-ml-[100%]' : ''
    }`}
  >
    {/* Warm antique parchment radial vignette matching hoavanphongthu.webp */}
    <div
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,250,235,0.35)_0%,rgba(234,222,191,0.2)_65%,rgba(196,174,132,0.28)_100%)]"
      aria-hidden="true"
    />
    <div className="paper-grain pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

    {/* Fine outer perimeter border */}
    <div className="pointer-events-none absolute inset-2 border border-[#9B783B]/25 sm:inset-4" />

    {/* Centered hoavanphongthu.webp parchment illustration (cranes + border + pink lotus) */}
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-1 sm:p-4">
      <img
        src="/images/hoavanphongthu.webp"
        alt=""
        aria-hidden="true"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 2.5%, black 97.5%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 2.5%, black 97.5%, transparent 100%)',
        }}
        className="h-full max-h-[820px] w-full max-w-[560px] select-none object-contain opacity-95"
      />
    </div>

    {/* Center Song Hỷ Medallion + Wedding Invitation + Highlighted Guest Name positioned neatly above lotus */}
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6">
      <div className="relative -mt-12 flex flex-col items-center text-center sm:-mt-14">
        {/* Scalloped Circular Song Hỷ (囍) Crest */}
        <ScallopedSongHyMedallion className="h-32 w-32 drop-shadow-[0_10px_22px_rgba(73,48,35,0.22)] sm:h-40 sm:w-40" />

        {/* Flowing "Wedding Invitation" script */}
        <p
          style={{ fontFamily: 'var(--font-invite-script)' }}
          className="mt-3 text-4xl leading-[1.06] text-[#8F1728] drop-shadow-[0_2px_10px_rgba(248,233,200,0.95)] sm:text-5xl"
        >
          Wedding
          <span className="-mt-1 block">Invitation</span>
        </p>

        {guestName && (
          <div className="mt-4 flex flex-col items-center">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#9B783B]" />
              <span className="font-sans text-[10px] font-semibold tracking-[0.3em] text-[#5D4334] uppercase">
                Trân trọng kính mời
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#9B783B]" />
            </div>
            <p className="mt-1.5 font-display text-3xl font-bold tracking-[0.06em] text-[#8F1728] drop-shadow-[0_2px_12px_rgba(255,253,248,0.9)] sm:text-4xl">
              {guestName}
            </p>
            <div className="mt-1.5 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#9B783B] to-transparent" />
          </div>
        )}

        <p className="mt-3 font-serif text-xs font-medium italic tracking-[0.08em] text-[#5D4334] drop-shadow-[0_1px_4px_rgba(248,233,200,0.95)]">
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
