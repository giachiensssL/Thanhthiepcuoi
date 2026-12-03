import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Compass, X, MailOpen } from 'lucide-react';
import { CHAPTERS, WEDDING_DATA } from '../data/weddingData';

interface GlobalChromeProps {
  envelopeOpened: boolean;
  activeChapter: string;
  scrollProgress: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onJumpChapter: (id: string) => void;
  onReplayEnvelope: () => void;
}

export const GlobalChrome: React.FC<GlobalChromeProps> = ({
  envelopeOpened,
  activeChapter,
  scrollProgress,
  isPlaying,
  onTogglePlay,
  onJumpChapter,
  onReplayEnvelope,
}) => {
  const [navOpen, setNavOpen] = useState(false);

  const activeChapterObj = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[1];

  return (
    <>
      {/* 1. Gold Scroll Progress Thread */}
      {envelopeOpened && (
        <div className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] bg-[#D8B36A]/15">
          <div
            className="h-full bg-gradient-to-r from-[#B08B42] via-[#D8B36A] to-[#8F1728] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.min(100, Math.max(2, scrollProgress * 100))}%` }}
          />
        </div>
      )}

      {/* 2. Desktop Editorial Vertical Chapter Rail (xl+) */}
      {envelopeOpened && (
        <aside
          aria-label="Mục lục các chương"
          className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
        >
          {CHAPTERS.map((chap) => {
            const isActive = activeChapter === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() =>
                  chap.id === 'chapter-01' ? onReplayEnvelope() : onJumpChapter(chap.id)
                }
                className="group flex items-center gap-2.5 text-right transition-all focus:outline-none"
              >
                <span
                  className={`rounded-full border border-[#D8B36A]/45 bg-[#FFFDF8]/90 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-[0.18em] shadow-xs backdrop-blur-xs transition-all ${
                    isActive
                      ? 'translate-x-0 font-semibold text-[#8F1728] opacity-100'
                      : 'translate-x-1 text-[#493023]/80 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                >
                  {chap.code} · {chap.label}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    isActive
                      ? 'h-2.5 w-2.5 border border-[#D8B36A] bg-[#8F1728] shadow-[0_0_0_3px_rgba(216,179,106,0.28)]'
                      : 'h-1.5 w-1.5 bg-[#D8B36A]/60 group-hover:bg-[#8F1728]'
                  }`}
                />
              </button>
            );
          })}
        </aside>
      )}

      {/* 3. Minimalist Global Floating Bar (Music Play/Pause + Chapter Navigation) */}
      <div className="pointer-events-none fixed right-0 bottom-3 left-0 z-40 flex items-center justify-center px-3 pb-[env(safe-area-inset-bottom)] sm:right-5 sm:bottom-5 sm:left-auto sm:justify-end sm:px-0">
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#D8B36A]/55 bg-[#FFFDF8]/94 px-2 py-1.5 shadow-[0_10px_30px_rgba(73,48,35,0.16)] backdrop-blur-md">
          {/* Music Toggle + Equalizer */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              isPlaying
                ? 'bg-[#8F1728] text-[#FFFDF8]'
                : 'bg-[#F5EBD8] text-[#493023] hover:bg-[#EADBC0]'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  <span className="w-[2px] animate-pulse bg-[#D8B36A]" style={{ height: '65%' }} />
                  <span
                    className="w-[2px] animate-pulse bg-[#D8B36A]"
                    style={{ height: '100%', animationDelay: '150ms' }}
                  />
                  <span
                    className="w-[2px] animate-pulse bg-[#D8B36A]"
                    style={{ height: '50%', animationDelay: '300ms' }}
                  />
                </span>
                <span className="text-[11px]">Nhạc nền</span>
              </>
            ) : (
              <>
                <Music className="h-3.5 w-3.5 text-[#8F1728]" />
                <span className="text-[11px]">Mở nhạc</span>
              </>
            )}
          </button>

          {/* Chapter Navigation Trigger */}
          {envelopeOpened && (
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label="Mở mục lục chương"
              className="flex items-center gap-1.5 rounded-full border border-[#D8B36A]/45 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#493023] transition-colors hover:border-[#8F1728] hover:text-[#8F1728]"
            >
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#8F1728]" />
              <span className="max-w-[110px] truncate">{activeChapterObj.label}</span>
            </button>
          )}
        </div>
      </div>

      {/* 4. Mobile & Tablet One-Handed Chapter Navigation Drawer */}
      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#493023]/55 p-3 backdrop-blur-xs sm:items-center"
            onClick={() => setNavOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ivory-silk-texture w-full max-w-md rounded-t-2xl border border-[#D8B36A]/65 p-6 shadow-2xl sm:rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D8B36A]/35 pb-3">
                <div>
                  <p className="font-display text-xs tracking-[0.22em] text-[#8F1728]">
                    {WEDDING_DATA.brand.name} · {WEDDING_DATA.brand.hanzi}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#493023]">
                    Hành Trình Sáu Chương
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setNavOpen(false)}
                  aria-label="Đóng mục lục"
                  className="rounded-full p-2 text-[#493023]/75 hover:bg-[#D8B36A]/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-2">
                {CHAPTERS.map((chap) => {
                  const isActive = activeChapter === chap.id;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => {
                        setNavOpen(false);
                        if (chap.id === 'chapter-01') {
                          onReplayEnvelope();
                        } else {
                          onJumpChapter(chap.id);
                        }
                      }}
                      className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-all ${
                        isActive
                          ? 'border-[#8F1728] bg-[#8F1728] text-[#FFFDF8]'
                          : 'border-[#D8B36A]/45 bg-[#FFFDF8]/70 text-[#493023] hover:border-[#8F1728]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-display text-sm font-semibold ${
                            isActive ? 'text-[#ECD5A4]' : 'text-[#8F1728]'
                          }`}
                        >
                          {chap.code}
                        </span>
                        <div>
                          <p className="text-sm font-medium">{chap.label}</p>
                          <p
                            className={`font-display text-xs italic ${
                              isActive ? 'text-[#ECD5A4]' : 'text-[#6F5140]'
                            }`}
                          >
                            {chap.en}
                          </p>
                        </div>
                      </div>
                      {chap.id === 'chapter-01' && <MailOpen className="h-4 w-4 opacity-80" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
