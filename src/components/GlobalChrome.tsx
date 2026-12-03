import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Compass, X, Sparkles, Check, Copy, MailOpen } from 'lucide-react';
import { CHAPTERS, WEDDING_DATA } from '../data/weddingData';
import type { InstrumentMode } from '../utils/audioEngine';

interface GlobalChromeProps {
  envelopeOpened: boolean;
  activeChapter: string;
  scrollProgress: number;
  isPlaying: boolean;
  instrument: InstrumentMode;
  guestName: string;
  onTogglePlay: () => void;
  onChangeInstrument: (mode: InstrumentMode) => void;
  onJumpChapter: (id: string) => void;
  onReplayEnvelope: () => void;
  onUpdateGuestName: (name: string) => void;
}

export const GlobalChrome: React.FC<GlobalChromeProps> = ({
  envelopeOpened,
  activeChapter,
  scrollProgress,
  isPlaying,
  instrument,
  guestName,
  onTogglePlay,
  onChangeInstrument,
  onJumpChapter,
  onReplayEnvelope,
  onUpdateGuestName,
}) => {
  const [navOpen, setNavOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [draftGuest, setDraftGuest] = useState(guestName);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeChapterObj = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[1];

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${
          draftGuest.trim() ? `?guest=${encodeURIComponent(draftGuest.trim())}` : ''
        }`
      : '';

  const handleCopyShare = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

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

      {/* 3. Global Bottom-Right / One-Handed Floating Bar (safe-area + 360px optimized) */}
      <div className="pointer-events-none fixed right-0 bottom-3 left-0 z-40 flex items-center justify-center px-2.5 pb-[env(safe-area-inset-bottom)] sm:right-5 sm:bottom-5 sm:left-auto sm:justify-end sm:px-0">
        <div className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-[#D8B36A]/55 bg-[#FFFDF8]/94 px-1.5 py-1 shadow-[0_10px_30px_rgba(73,48,35,0.16)] backdrop-blur-md sm:gap-1.5 sm:px-2 sm:py-1.5">
          {/* Music Toggle + Equalizer */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:gap-2 sm:px-3 sm:text-xs ${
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
              </>
            ) : (
              <>
                <Music className="h-3.5 w-3.5 text-[#8F1728]" />
                <span className="hidden sm:inline">Nhạc</span>
              </>
            )}
          </button>

          {/* Piano / Violin Instrument Selector */}
          <div className="flex items-center rounded-full border border-[#D8B36A]/40 bg-[#F5EBD8]/70 p-0.5 text-[10px] sm:text-[11px]">
            {(['piano', 'violin'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onChangeInstrument(mode)}
                className={`rounded-full px-2 py-1 capitalize transition-all sm:px-2.5 ${
                  instrument === mode
                    ? 'bg-[#FFFDF8] font-semibold text-[#8F1728] shadow-xs'
                    : 'text-[#493023]/70 hover:text-[#493023]'
                }`}
              >
                {mode === 'piano' ? 'Piano' : 'Violin'}
              </button>
            ))}
          </div>

          {/* Chapter Navigation Trigger */}
          {envelopeOpened && (
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label="Mở mục lục chương"
              className="flex items-center gap-1 rounded-full border border-[#D8B36A]/45 bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-medium text-[#493023] transition-colors hover:border-[#8F1728] hover:text-[#8F1728] sm:gap-1.5 sm:px-3 sm:text-xs"
            >
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#8F1728]" />
              <span className="max-w-[78px] truncate sm:max-w-[96px]">{activeChapterObj.label}</span>
            </button>
          )}

          {/* Personalize Link Button */}
          <button
            type="button"
            onClick={() => {
              setDraftGuest(guestName);
              setShareOpen(true);
            }}
            aria-label="Cá nhân hóa tên khách mời"
            title="Cá nhân hóa thiệp mời"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8B36A]/45 bg-[#FFFDF8] text-[#8F1728] transition-colors hover:bg-[#F5EBD8]"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </button>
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

      {/* 5. Guest Personalization Link Helper Modal */}
      <AnimatePresence>
        {shareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#493023]/55 p-4 backdrop-blur-xs"
            onClick={() => setShareOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="ivory-silk-texture w-full max-w-md border border-[#D8B36A]/70 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-[#D8B36A]/35 pb-3">
                <div>
                  <p className="font-display text-xs uppercase tracking-[0.2em] text-[#8F1728]">
                    Personalized Invitation
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#493023]">
                    Cá Nhân Hóa Tên Khách Mời
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShareOpen(false)}
                  aria-label="Đóng"
                  className="rounded-full p-1.5 text-[#493023]/75 hover:bg-[#D8B36A]/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#6F5140]">
                Nhập tên khách mời để xem trực tiếp lời mời cá nhân hóa trên phong thư và tạo đường
                dẫn riêng (`?guest=...`) gửi tặng từng vị khách quý.
              </p>

              <label className="mt-4 block text-xs font-medium uppercase tracking-[0.12em] text-[#493023]">
                Tên khách mời hiển thị
                <input
                  type="text"
                  value={draftGuest}
                  onChange={(e) => setDraftGuest(e.target.value)}
                  placeholder="Ví dụ: Anh Tuấn & Chị Lan"
                  className="mt-2 w-full border-b border-[#8F1728]/45 bg-transparent py-2 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
                />
              </label>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onUpdateGuestName(draftGuest.trim());
                    setShareOpen(false);
                  }}
                  className="bg-[#8F1728] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#FFFDF8] uppercase transition-colors hover:bg-[#680E1B]"
                >
                  Áp dụng ngay
                </button>
                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="flex items-center gap-1.5 border border-[#D8B36A] bg-[#FFFDF8] px-4 py-2 text-xs font-medium text-[#493023] transition-colors hover:bg-[#F5EBD8]"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8F1728]" />
                      Đã sao chép link
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8F1728]" />
                      Sao chép đường dẫn riêng
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
