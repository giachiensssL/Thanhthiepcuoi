import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LoadingCurtain } from './components/LoadingCurtain';
import { GlobalChrome } from './components/GlobalChrome';
import { Chapter01Envelope } from './chapters/Chapter01Envelope';
import { Chapter02Couple } from './chapters/Chapter02Couple';
import { Chapter03Memories } from './chapters/Chapter03Memories';
import { Chapter04LoveStory } from './chapters/Chapter04LoveStory';
import { Chapter05WeddingDay } from './chapters/Chapter05WeddingDay';
import { Chapter06WithLove } from './chapters/Chapter06WithLove';
import { InviteGeneratorPage } from './pages/InviteGeneratorPage';
import { weddingAudio } from './utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

function readParamsFromUrl(): { guestName: string; guestNote: string; isBuilderRoute: boolean } {
  if (typeof window === 'undefined') {
    return { guestName: '', guestNote: '', isBuilderRoute: false };
  }
  const params = new URLSearchParams(window.location.search);
  const guestName = (params.get('guest') ?? params.get('to') ?? '').trim();
  const guestNote = (params.get('note') ?? '').trim();
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const pageParam = (params.get('page') ?? '').toLowerCase();
  const isBuilderRoute =
    path === '/tao-thiep' ||
    path === '/tao-thiep/' ||
    hash === '#/tao-thiep' ||
    pageParam === 'tao-thiep';

  return { guestName, guestNote, isBuilderRoute };
}

export function App() {
  const initialRoute = readParamsFromUrl();
  const [isBuilderRoute, setIsBuilderRoute] = useState(initialRoute.isBuilderRoute);
  const [guestName] = useState<string>(initialRoute.guestName);
  const [guestNote] = useState<string>(initialRoute.guestNote);

  const [loaded, setLoaded] = useState(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [envelopeSplitting, setEnvelopeSplitting] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string>('chapter-02');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [chromeModalOpen, setChromeModalOpen] = useState(false);

  // Sync audio playback state with HTML5 Audio events
  useEffect(() => {
    return weddingAudio.subscribe(setIsPlaying);
  }, []);

  // Automatically start background MP3 as soon as invitation opens (and on first interaction if blocked by browser policy)
  useEffect(() => {
    if (isBuilderRoute) return;

    let unlocked = false;
    const tryStart = async () => {
      if (unlocked || weddingAudio.wasUserMuted()) return;
      const ok = await weddingAudio.start(true);
      if (ok) {
        unlocked = true;
        cleanup();
      }
    };

    const onFirstGesture = () => {
      void tryStart();
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };

    void tryStart();
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });

    return () => {
      cleanup();
    };
  }, [isBuilderRoute]);

  // Listen to browser back/forward navigation between invitation & /tao-thiep
  useEffect(() => {
    const onPopState = () => {
      const next = readParamsFromUrl();
      setIsBuilderRoute(next.isBuilderRoute);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  const handleTogglePlay = useCallback(() => {
    void weddingAudio.toggle();
  }, []);

  const handleStartEnvelopeOpen = useCallback(() => {
    setEnvelopeSplitting(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!weddingAudio.wasUserMuted() && !weddingAudio.isPlaying()) {
      void weddingAudio.start(false);
    }
  }, []);

  const handleEnvelopeOpened = useCallback(() => {
    setEnvelopeOpened(true);
    setEnvelopeSplitting(false);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setEnvelopeSplitting(false);
    setEnvelopeOpened(false);
  }, []);

  const handleJumpChapter = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track scroll progress & active chapter across Chapters 02-06
  useEffect(() => {
    if (!envelopeOpened || isBuilderRoute) return;

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = ['chapter-02', 'chapter-03', 'chapter-04', 'chapter-05', 'chapter-06'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [envelopeOpened, isBuilderRoute]);

  useEffect(() => {
    return () => weddingAudio.stop(false);
  }, []);

  // Separate Guest Link Generator Page (/tao-thiep)
  if (isBuilderRoute) {
    return (
      <InviteGeneratorPage
        onBackToWedding={() => {
          window.history.pushState(null, '', '/');
          setIsBuilderRoute(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-dvh w-full bg-[#F6F5F1] sm:flex sm:justify-center">
      <div className="relative min-h-dvh w-full max-w-[430px] overflow-x-clip bg-[#F5EBD8] text-[#493023] sm:shadow-[0_0_48px_rgba(73,48,35,0.12)]">
        {!loaded && <LoadingCurtain onComplete={() => setLoaded(true)} />}

        {/* PAGE 01 – OPENING ENVELOPE (CENTER-SPLIT DOORS) */}
        {loaded && (
          <Chapter01Envelope
            guestName={guestName}
            isOpen={envelopeOpened}
            onStartOpen={handleStartEnvelopeOpen}
            onOpenComplete={handleEnvelopeOpened}
          />
        )}

        {/* CHAPTERS 02–06 – CONTINUOUS CINEMATIC EDITORIAL JOURNEY */}
        <main
          className={
            envelopeOpened
              ? 'block'
              : envelopeSplitting
                ? 'h-dvh overflow-hidden opacity-100'
                : 'pointer-events-none h-dvh overflow-hidden opacity-0'
          }
          aria-hidden={!envelopeOpened}
        >
          <Chapter02Couple
            envelopeOpened={envelopeOpened || envelopeSplitting}
            onExploreMemories={() => handleJumpChapter('chapter-03')}
          />
          <Chapter03Memories />
          <Chapter04LoveStory onContinueWeddingDay={() => handleJumpChapter('chapter-05')} />
          <Chapter05WeddingDay
            guestName={guestName}
            guestNote={guestNote}
            hideMapEmbed={chromeModalOpen}
          />
          <Chapter06WithLove key={guestName || 'default'} guestName={guestName} />
        </main>

        {/* MINIMALIST GLOBAL INTERACTIVE CONTROLS */}
        {loaded && (
          <GlobalChrome
            envelopeOpened={envelopeOpened}
            activeChapter={activeChapter}
            scrollProgress={scrollProgress}
            isPlaying={isPlaying}
            guestName={guestName}
            onTogglePlay={handleTogglePlay}
            onJumpChapter={handleJumpChapter}
            onReplayEnvelope={handleReplayEnvelope}
            onModalChange={setChromeModalOpen}
          />
        )}
      </div>
    </div>
  );
}

export default App;
