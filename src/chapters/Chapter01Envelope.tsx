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

/** Shared full-viewport crimson lotus & crane envelope artwork rendered inside each half-door */
const CoverArtworkLayer: React.FC<{ guestName: string; side: 'left' | 'right' }> = ({
  guestName,
  side,
}) => (
  <div
    className={`relative flex h-full w-[200%] shrink-0 items-center justify-center overflow-hidden bg-[#8D0E1B] p-0 sm:px-6 sm:py-6 ${
      side === 'right' ? '-ml-[100%]' : ''
    }`}
  >
    {/* Deep crimson silk backdrop gradient around envelope frame */}
    <div
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(190,22,38,0.55)_0%,rgba(141,14,27,0.85)_62%,rgba(96,8,16,0.95)_100%)]"
      aria-hidden="true"
    />
    <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

    {/* Full-bleed edge-to-edge on mobile (736:1583); proportioned 736:1103 framed sheet on tablet/desktop */}
    <div className="relative h-full w-full overflow-hidden sm:h-auto sm:aspect-[736/1103] sm:w-[min(92vw,calc(90dvh*0.6673))] sm:max-w-[540px] sm:border sm:border-[#D8B36A]/45 sm:shadow-[0_24px_60px_rgba(38,4,8,0.55)]">
      {/* Mobile full-screen crimson artwork (keeps exact border & pink lotus; cranes rendered on animated layer) */}
      <img
        src="/images/hoavanphongthu-mobile-red.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill sm:hidden"
      />
      {/* Tablet / Desktop crimson artwork */}
      <img
        src="/images/hoavanphongthu-red.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full select-none object-fill sm:block"
      />

      {/* Safe upper-middle zone strictly above the top pink lotus bud */}
      <div className="absolute inset-x-[9%] top-[11%] bottom-[31%] z-10 flex flex-col items-center justify-center text-center sm:top-[8.5%] sm:bottom-[41.5%]">
        {/* Enlarged Scalloped Circular Song Hỷ (囍) Crest */}
        <ScallopedSongHyMedallion className="h-36 w-36 shrink-0 drop-shadow-[0_12px_26px_rgba(45,5,10,0.48)] sm:h-32 sm:w-32 md:h-36 md:w-36" />

        {/* Flowing "Wedding Invitation" script */}
        <p
          style={{ fontFamily: 'var(--font-invite-script)' }}
          className="mt-4 text-[40px] leading-[1.03] text-[#FFFDF8] drop-shadow-[0_3px_10px_rgba(52,6,12,0.65)] sm:mt-4 sm:text-4xl md:text-5xl"
        >
          Wedding
          <span className="-mt-0.5 block">Invitation</span>
        </p>

        {guestName && (
          <div className="mt-5 flex max-w-full flex-col items-center sm:mt-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#ECD5A4] sm:w-10" />
              <span className="font-sans text-[10px] font-semibold tracking-[0.28em] text-[#ECD5A4] uppercase">
                Trân trọng kính mời
              </span>
              <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#ECD5A4] sm:w-10" />
            </div>
            <p className="mt-2 max-w-full break-words font-display text-3xl leading-tight font-bold tracking-[0.05em] text-[#FFFDF8] drop-shadow-[0_2px_12px_rgba(236,213,164,0.45)] sm:text-3xl md:text-4xl">
              {guestName}
            </p>
            <div className="mt-2 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#D8B36A] to-transparent" />
          </div>
        )}

        <p className="mt-5 font-serif text-[13px] italic tracking-[0.08em] text-[#ECD5A4]/95 drop-shadow sm:mt-4 sm:text-xs">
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
  const cardOverlayRef = useRef<HTMLDivElement>(null);
  const cranesRef = useRef<HTMLImageElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [opening, setOpening] = useState(false);

  // Subtle entrance when mounted / replayed
  useEffect(() => {
    if (isOpen) return;

    const ctx = gsap.context(() => {
      gsap.set([leftDoorRef.current, rightDoorRef.current], { xPercent: 0, opacity: 1 });
      gsap.set(seamGlowRef.current, { opacity: 0, scaleY: 0.4 });
      if (cranesRef.current) {
        gsap.set(cranesRef.current, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          scaleY: 1,
          opacity: 1,
        });
      }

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

  // 1. Two cranes fly a full graceful circle & perch onto the pink lotus
  // 2. Center-split sliding doors pull open smoothly from the middle
  const handleOpenEnvelope = () => {
    if (opening || isOpen) return;
    setOpening(true);
    onStartOpen?.();

    const tl = gsap.timeline({
      onComplete: () => {
        setOpening(false);
        onOpenComplete();
      },
    });

    const cardRect = cardOverlayRef.current?.getBoundingClientRect();
    const cw = cardRect?.width ?? 390;
    const ch = cardRect?.height ?? 844;
    const isMob = window.innerWidth < 640;

    // Flight end delta: start center (~80.8% W, ~12-17% H) -> lotus bud top (~48% W, ~71% mobile / ~61% desktop)
    const dxEnd = -0.325 * cw;
    const dyEnd = (isMob ? 0.59 : 0.44) * ch;
    const flightProxy = { t: 0 };

    if (cranesRef.current) {
      tl.to(flightProxy, {
        t: 1,
        duration: 1.55,
        ease: 'sine.inOut',
        onUpdate: () => {
          if (!cranesRef.current) return;
          const t = flightProxy.t;
          const easeT = t * t * (3 - 2 * t);
          const loop = t * Math.PI * 2;
          // Counter-clockwise circular loop around the invitation before landing softly on the lotus
          const x = dxEnd * easeT - 0.32 * cw * Math.sin(loop);
          const y =
            dyEnd * easeT - 0.12 * ch * Math.sin(loop) + 0.1 * ch * (1 - Math.cos(loop));
          const bankTilt = Math.sin(loop) * 14 * (1 - easeT * 0.65) - 6 * easeT;
          const wingBeat = 1 - 0.06 * Math.abs(Math.sin(t * Math.PI * 7)) * (1 - easeT);
          const perchScale = 1 - 0.24 * easeT;

          gsap.set(cranesRef.current, {
            x,
            y,
            rotation: bankTilt,
            scale: perchScale,
            scaleY: perchScale * wingBeat,
          });
        },
      });
    }

    // Subtle sparkle & golden seam glow just as the cranes perch onto the lotus
    tl.call(triggerCenterSplitSparkles, [], '+=0.08')
      .to(seamGlowRef.current, {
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
      );

    if (cranesRef.current) {
      // Cranes ride seamlessly out to the right perched with the lotus flower as doors open
      tl.to(
        cranesRef.current,
        {
          x: dxEnd + window.innerWidth * 0.52,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        '<',
      );
    }

    tl.to(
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
        className="absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden"
      >
        <CoverArtworkLayer guestName={guestName} side="left" />
      </div>

      {/* Right Sliding Door (seamless before opening; no center line or drop shadow) */}
      <div
        ref={rightDoorRef}
        className="absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden"
      >
        <CoverArtworkLayer guestName={guestName} side="right" />
      </div>

      {/* Unclipped Overlay Layer holding the Animated Flying Cranes directly over the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-0 sm:px-6 sm:py-6"
      >
        <div
          ref={cardOverlayRef}
          className="relative h-full w-full sm:h-auto sm:aspect-[736/1103] sm:w-[min(92vw,calc(90dvh*0.6673))] sm:max-w-[540px]"
        >
          <img
            ref={cranesRef}
            src="/images/cranes-pair.webp"
            alt=""
            className="pointer-events-none absolute top-[4.74%] left-[61.82%] aspect-[279/233] w-[37.91%] origin-center select-none will-change-transform sm:top-[6.8%]"
          />
        </div>
      </div>

      {/* Center Seam Golden Light Line (hidden until user clicks to open) */}
      <div
        ref={seamGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[25] w-3 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#ECD5A4] to-transparent opacity-0 blur-[3px]"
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
