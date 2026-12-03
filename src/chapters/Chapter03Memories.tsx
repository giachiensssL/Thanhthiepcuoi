import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, Pause, Play } from 'lucide-react';
import { WEDDING_DATA, type AlbumPhoto } from '../data/weddingData';
import { FloralDivider } from '../components/Ornaments';
import { FullscreenPhotoViewer, type ViewerPhotoItem } from '../components/FullscreenPhotoViewer';

gsap.registerPlugin(ScrollTrigger);

export const Chapter03Memories: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lastFrameRef = useRef<HTMLDivElement>(null);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [filmProgress, setFilmProgress] = useState(0);

  const photos = WEDDING_DATA.album;
  const widePhoto = photos[0]; // 1. Một ảnh lớn toàn chiều rộng
  const offsetA = photos[1]; // 2a. Hai ảnh nhỏ đặt lệch nhau
  const offsetB = photos[2]; // 2b. Hai ảnh nhỏ đặt lệch nhau
  const tallPhoto = photos[3]; // 3. Một ảnh dọc chiếm chiều cao lớn
  const horizontalAccent = photos[4]; // 4. Một ảnh ngang làm điểm nhấn

  const viewerItems: ViewerPhotoItem[] = useMemo(
    () =>
      photos.map((p) => ({
        id: p.id,
        src: p.src,
        alt: p.alt,
        caption: p.caption,
        subtitle: p.chapterNote,
      })),
    [photos],
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const frames = gsap.utils.toArray<HTMLElement>('.album-reveal-frame');
      frames.forEach((frame, i) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0, y: 24 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: i % 2 === 0 ? 0 : 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      if (lastFrameRef.current) {
        gsap.to(lastFrameRef.current, {
          scale: 0.96,
          y: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: lastFrameRef.current,
            start: 'center center',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!filmPlaying) return;
    const interval = window.setInterval(() => {
      setFilmProgress((prev) =>
        prev >= 100 ? 0 : prev + 100 / (WEDDING_DATA.filmReel.durationSeconds * 10),
      );
    }, 100);
    return () => window.clearInterval(interval);
  }, [filmPlaying]);

  const activeSceneIdx = Math.min(
    WEDDING_DATA.filmReel.scenes.length - 1,
    Math.floor((filmProgress / 100) * WEDDING_DATA.filmReel.scenes.length),
  );
  const activeScene = WEDDING_DATA.filmReel.scenes[activeSceneIdx];

  const renderEditorialPhoto = (
    photo: AlbumPhoto,
    index: number,
    extraClass = '',
    innerRef?: React.Ref<HTMLDivElement>,
  ) => (
    <figure ref={innerRef} className={`album-reveal-frame group relative ${extraClass}`}>
      <button
        type="button"
        onClick={() => setLightboxIndex(index)}
        aria-label={`Phóng to ảnh: ${photo.caption}`}
        className={`relative block w-full overflow-hidden border border-[#D8B36A]/50 bg-[#EADBC0] p-1.5 text-left shadow-[0_14px_34px_rgba(73,48,35,0.1)] focus:outline-none focus:ring-1 focus:ring-[#8F1728] sm:p-2 ${photo.aspectClass}`}
      >
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: photo.objectPosition ?? '50% 20%' }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#493023]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex items-center gap-1.5 bg-[#FFFDF8]/92 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-[#493023] uppercase opacity-0 shadow-xs transition-opacity duration-300 group-hover:opacity-100">
            <Expand className="h-3 w-3 text-[#8F1728]" />
            Xem toàn màn hình
          </span>
        </div>
      </button>
      <figcaption className="mt-2 flex flex-col gap-0.5 border-b border-[#D8B36A]/30 pb-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:pb-2">
        <span className="font-serif text-[11px] italic leading-snug text-[#493023] sm:text-sm">
          {photo.caption}
        </span>
        <span className="shrink-0 font-display text-[10px] tracking-[0.16em] text-[#8F1728] uppercase sm:text-[11px]">
          {photo.chapterNote}
        </span>
      </figcaption>
    </figure>
  );

  return (
    <section
      id="chapter-03"
      ref={sectionRef}
      aria-label="Chương 03: Album Kỷ Niệm"
      className="paper-grain relative overflow-hidden bg-[#FFFDF8] px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[740px]">
        {/* Chapter Header */}
        <header className="mx-auto max-w-xl text-center">
          <p className="font-display text-[11px] tracking-[0.32em] text-[#8F1728] uppercase sm:text-xs">
            CHAPTER III · OUR WEDDING ALBUM
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.04em] text-[#493023] sm:text-5xl">
            Wedding Memories
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#6F5140] sm:text-sm">
            Chạm vào từng bức ảnh để xem toàn màn hình, vuốt trái/phải hoặc phóng to bằng hai ngón tay.
          </p>
          <FloralDivider className="mx-auto mt-4 h-6 w-44 sm:mt-5 sm:w-48" color="#D8B36A" accent="#E9A6A0" />
        </header>

        {/* 1. Một ảnh lớn toàn chiều rộng */}
        <div className="mt-10 sm:mt-14">{renderEditorialPhoto(widePhoto, 0)}</div>

        {/* Trích dẫn xen kẽ 1 */}
        <blockquote className="mx-auto my-10 max-w-xl border-y border-[#D8B36A]/45 py-5 text-center font-serif text-sm italic leading-relaxed text-[#493023] sm:my-14 sm:py-7 sm:text-lg">
          {WEDDING_DATA.albumQuotes[0]}
        </blockquote>

        {/* 2. Hai ảnh nhỏ đặt lệch nhau (giữ nguyên bố cục lệch nhau trên cả mobile & desktop) */}
        <div className="grid grid-cols-12 items-start gap-3 sm:gap-8">
          <div className="col-span-6">
            {renderEditorialPhoto(offsetA, 1)}
          </div>
          <div className="col-span-6 mt-9 sm:mt-16">
            {renderEditorialPhoto(offsetB, 2)}
          </div>
        </div>

        {/* Trích dẫn xen kẽ 2 */}
        <blockquote className="mx-auto my-10 max-w-xl border-y border-[#D8B36A]/45 py-5 text-center font-serif text-sm italic leading-relaxed text-[#493023] sm:my-14 sm:py-7 sm:text-lg">
          {WEDDING_DATA.albumQuotes[1]}
        </blockquote>

        {/* 3. Một ảnh dọc chiếm chiều cao lớn + Thước phim ngắn */}
        <div className="space-y-10 sm:space-y-14">
          <div className="mx-auto w-full max-w-[300px] sm:max-w-[400px]">
            {renderEditorialPhoto(tallPhoto, 3)}
          </div>

          <div className="border border-[#D8B36A]/55 bg-[#F5EBD8]/70 p-4 sm:p-6">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-[11px] tracking-[0.24em] text-[#8F1728] uppercase">
                  {WEDDING_DATA.filmReel.title}
                </p>
                <p className="font-serif text-xs italic text-[#493023] sm:text-sm">
                  {WEDDING_DATA.filmReel.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFilmPlaying((p) => !p)}
                aria-label={filmPlaying ? 'Tạm dừng thước phim cưới' : 'Phát thước phim cưới'}
                className="inline-flex items-center gap-2 border border-[#8F1728] bg-[#8F1728] px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] text-[#FFFDF8] uppercase transition-colors hover:bg-[#680E1B] sm:px-4 sm:text-xs"
              >
                {filmPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{filmPlaying ? 'Tạm dừng' : 'Phát phim'}</span>
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#493023]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeScene.image}
                  src={activeScene.image}
                  alt={activeScene.verse}
                  initial={{ opacity: 0.25, scale: 1.0 }}
                  animate={{ opacity: 1, scale: filmPlaying ? 1.08 : 1.02 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ opacity: { duration: 0.7 }, scale: { duration: 6, ease: 'linear' } }}
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-[#493023]/90 sm:h-6" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-[#493023]/90 sm:h-6" />
              <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[#493023]/75 via-transparent to-transparent pb-5 sm:pb-8">
                <p className="px-4 text-center font-serif text-xs italic text-[#FFFDF8] drop-shadow sm:text-sm">
                  {activeScene.verse}
                </p>
              </div>

              {!filmPlaying && (
                <button
                  type="button"
                  onClick={() => setFilmPlaying(true)}
                  aria-label="Phát thước phim cưới"
                  className="absolute top-[38%] left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8B36A] bg-[#8F1728]/88 text-[#FFFDF8] shadow-xl backdrop-blur-xs transition-transform hover:scale-105 sm:top-1/2 sm:h-14 sm:w-14"
                >
                  <Play className="ml-0.5 h-5 w-5" />
                </button>
              )}
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div className="h-[2px] flex-1 overflow-hidden bg-[#D8B36A]/35">
                <div
                  className="h-full bg-[#8F1728] transition-[width] duration-100"
                  style={{ width: `${filmProgress}%` }}
                />
              </div>
              <span className="font-sans text-[11px] tabular-nums text-[#6F5140]">
                00:{String(Math.floor((filmProgress / 100) * WEDDING_DATA.filmReel.durationSeconds)).padStart(2, '0')} / 00:{WEDDING_DATA.filmReel.durationSeconds}
              </span>
            </div>
          </div>
        </div>

        {/* 4. Một ảnh ngang làm điểm nhấn */}
        <div className="mt-12 sm:mt-16">
          {renderEditorialPhoto(horizontalAccent, 4, 'w-full', lastFrameRef)}
        </div>
      </div>

      {/* Interactive Fullscreen Photo Viewer (Swipe + Two-Finger Pinch Zoom + Lazy Adjacent Load) */}
      <FullscreenPhotoViewer
        photos={viewerItems}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
