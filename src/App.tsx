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
import { weddingAudio, type InstrumentMode } from './utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

function readGuestFromUrl(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('guest') ?? params.get('to') ?? '';
  return raw.trim();
}

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [envelopeSplitting, setEnvelopeSplitting] = useState(false);
  const [guestName, setGuestName] = useState<string>(() => readGuestFromUrl());
  const [activeChapter, setActiveChapter] = useState<string>('chapter-02');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [instrument, setInstrument] = useState<InstrumentMode>('piano');
  const [userToggledAudio, setUserToggledAudio] = useState(false);

  // Sync URL query param cleanly when guest name is personalized in-app
  const handleUpdateGuestName = useCallback((name: string) => {
    setGuestName(name);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (name) {
        url.searchParams.set('guest', name);
      } else {
        url.searchParams.delete('guest');
      }
      window.history.replaceState(null, '', url.toString());
    }
  }, []);

  const handleTogglePlay = useCallback(() => {
    setUserToggledAudio(true);
    if (isPlaying) {
      weddingAudio.stop();
      setIsPlaying(false);
    } else {
      weddingAudio.start(instrument);
      setIsPlaying(true);
    }
  }, [isPlaying, instrument]);

  const handleChangeInstrument = useCallback(
    (mode: InstrumentMode) => {
      setInstrument(mode);
      weddingAudio.setInstrument(mode);
      if (!isPlaying) {
        setUserToggledAudio(true);
        weddingAudio.start(mode);
        setIsPlaying(true);
      }
    },
    [isPlaying],
  );

  const handleStartEnvelopeOpen = useCallback(() => {
    setEnvelopeSplitting(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!userToggledAudio && !isPlaying) {
      weddingAudio.start(instrument);
      setIsPlaying(true);
    }
  }, [instrument, isPlaying, userToggledAudio]);

  // Opening the envelope is an explicit user gesture -> unlock scroll & gently start music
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
    if (!envelopeOpened) return;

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
  }, [envelopeOpened]);

  // Stop audio cleanly on unmount
  useEffect(() => {
    return () => weddingAudio.stop();
  }, []);

  return (
    <div className="relative min-h-dvh bg-[#F5EBD8] text-[#493023]">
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
        <Chapter05WeddingDay />
        <Chapter06WithLove key={guestName || 'default'} guestName={guestName} />
      </main>

      {/* GLOBAL INTERACTIVE CONTROLS */}
      {loaded && (
        <GlobalChrome
          envelopeOpened={envelopeOpened}
          activeChapter={activeChapter}
          scrollProgress={scrollProgress}
          isPlaying={isPlaying}
          instrument={instrument}
          guestName={guestName}
          onTogglePlay={handleTogglePlay}
          onChangeInstrument={handleChangeInstrument}
          onJumpChapter={handleJumpChapter}
          onReplayEnvelope={handleReplayEnvelope}
          onUpdateGuestName={handleUpdateGuestName}
        />
      )}
    </div>
  );
}

export default App;
