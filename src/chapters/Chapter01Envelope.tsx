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

    {/* Center Vertical Crimson Medallion Ribbon + Song Hỷ + Wedding Invitation */}
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4">
      <div className="relative flex flex-col items-center rounded-full border border-[#D8B36A]/55 bg-gradient-to-b from-[#C71628] via-[#B41122] to-[#8F0E1B] px-7 pt-5 pb-8 shadow-[0_22px_52px_rgba(38,4,8,0.52)] sm:px-9 sm:pt-6 sm:pb-10">
        {/* Scalloped Circular Song Hỷ (囍) Crest */}
        <ScallopedSongHyMedallion className="h-40 w-40 drop-shadow-[0_8px_18px_rgba(45,6,10,0.45)] sm:h-48 sm:w-48" />

        {/* Flowing "Wedding Invitation" script (No couple names on cover) */}
        <div className="mt-3 text-center">
          <p
            style={{ fontFamily: 'var(--font-invite-script)' }}
            className="text-3xl leading-[1.08] text-[#FFFDF8] drop-shadow-[0_2px_6px_rgba(45,6,10,0.4)] sm:text-4xl"
          >
            Wedding
            <span className="block -mt-1">Invitation</span>
          </p>

          {guestName && (
            <div className="mt-2.5 border-t border-[#D8B36A]/45 pt-2">
              <span className="block font-sans text-[9px] tracking-[0.24em] text-[#ECD5A4] uppercase">
                Trân trọng kính mời
              </span>
              <span className="mt-0.5 block font-display text-base font-semibold tracking-wide text-[#FFFDF8]">
                {guestName}
              </span>
            </div>
          )}

          <p className="mt-2.5 font-serif text-[11px] italic tracking-[0.08em] text-[#ECD5A4]">
            {WEDDING_DATA.brand.tagline}
          </p>
        </div>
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
