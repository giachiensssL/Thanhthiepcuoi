import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { WEDDING_DATA } from '../data/weddingData';
import {
  EnvelopeCloudPattern,
  EnvelopeFloralMandala,
  ScallopedSongHyMedallion,
} from '../components/Ornaments';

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

/** Shared full-viewport symmetrical red brocade cover artwork rendered inside each half-door */
const CoverArtworkLayer: React.FC<{ guestName: string; side: 'left' | 'right' }> = ({
  guestName,
  side,
}) => (
  <div
    className={`relative h-full w-[200%] shrink-0 overflow-hidden bg-[#B51423] ${
      side === 'right' ? '-ml-[100%]' : ''
    }`}
  >
    {/* Deep crimson radial silk sheen */}
    <div
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,#CC1A2B_0%,#A41221_55%,#7A0B16_100%)]"
      aria-hidden="true"
    />
    {/* Subtle fine-art paper texture */}
    <div className="paper-grain pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />

    {/* Repeating Eastern swirling cloud brocade */}
    <EnvelopeCloudPattern idSuffix={side} />

    {/* Fine Antique Gold Outer Perimeter Frame */}
    <div className="pointer-events-none absolute inset-2.5 border border-[#D8B36A]/45 sm:inset-5" />

    {/* Top Symmetric Floral Mandala */}
    <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
      <EnvelopeFloralMandala className="h-32 w-full max-w-[480px] sm:h-40 md:h-44" />
    </div>

    {/* Bottom Symmetric Floral Mandala */}
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
      <EnvelopeFloralMandala flip className="h-32 w-full max-w-[480px] sm:h-40 md:h-44" />
    </div>

    {/* Center Song Hỷ Medallion + Wedding Invitation + Highlighted Guest Name (No rounded pill container) */}
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6">
      <div className="relative flex flex-col items-center text-center">
        {/* Scalloped Circular Song Hỷ (囍) Crest */}
        <ScallopedSongHyMedallion className="h-40 w-40 drop-shadow-[0_12px_28px_rgba(38,4,8,0.55)] sm:h-48 sm:w-48" />

        {/* Flowing "Wedding Invitation" script */}
        <p
          style={{ fontFamily: 'var(--font-invite-script)' }}
          className="mt-4 text-4xl leading-[1.06] text-[#FFFDF8] drop-shadow-[0_3px_10px_rgba(38,4,8,0.55)] sm:text-5xl"
        >
          Wedding
          <span className="-mt-1 block">Invitation</span>
        </p>

        {guestName && (
          <div className="mt-5 flex flex-col items-center">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#ECD5A4]" />
              <span className="font-sans text-[10px] font-medium tracking-[0.3em] text-[#ECD5A4] uppercase">
                Trân trọng kính mời
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#ECD5A4]" />
            </div>
            <p className="mt-2 font-display text-3xl font-semibold tracking-[0.06em] text-[#FFFDF8] drop-shadow-[0_2px_12px_rgba(236,213,164,0.45)] sm:text-4xl">
              {guestName}
            </p>
            <div className="mt-2 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#D8B36A] to-transparent" />
          </div>
        )}

        <p className="mt-4 font-serif text-xs italic tracking-[0.08em] text-[#ECD5A4]/90 drop-shadow">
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
