import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Pause,
  Compass,
  X,
  MailOpen,
  Send,
  Gift,
  Check,
  Copy,
} from 'lucide-react';
import { CHAPTERS, WEDDING_DATA } from '../data/weddingData';
import { postWish, type RealtimeWishEntry } from '../services/guestbookService';

interface GlobalChromeProps {
  envelopeOpened: boolean;
  activeChapter: string;
  scrollProgress: number;
  isPlaying: boolean;
  guestName?: string;
  onTogglePlay: () => void;
  onJumpChapter: (id: string) => void;
  onReplayEnvelope: () => void;
  onModalChange?: (open: boolean) => void;
}

export const GlobalChrome: React.FC<GlobalChromeProps> = ({
  envelopeOpened,
  activeChapter,
  scrollProgress,
  isPlaying,
  guestName = '',
  onTogglePlay,
  onJumpChapter,
  onReplayEnvelope,
  onModalChange,
}) => {
  const [navOpen, setNavOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);

  useEffect(() => {
    const isOpen = navOpen || giftOpen;
    document.body.classList.toggle('hy-modal-open', isOpen);
    onModalChange?.(isOpen);
    return () => {
      document.body.classList.remove('hy-modal-open');
      onModalChange?.(false);
    };
  }, [navOpen, giftOpen, onModalChange]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quick Wish Messaging Bar state
  const [quickMessage, setQuickMessage] = useState('');
  const [quickName, setQuickName] = useState(guestName);
  const [composerExpanded, setComposerExpanded] = useState(false);
  const [quickFeedback, setQuickFeedback] = useState<string | null>(null);
  const [sendingQuick, setSendingQuick] = useState(false);

  const activeChapterObj = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[1];

  const handleCopyAccount = async (id: string, acc: string) => {
    try {
      await navigator.clipboard.writeText(acc.replace(/\s+/g, ''));
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleQuickWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMsg = quickMessage.trim();
    const cleanName = quickName.trim();

    if (!cleanMsg) {
      setComposerExpanded(true);
      return;
    }
    if (cleanName.length < 2) {
      setComposerExpanded(true);
      setQuickFeedback('Vui lòng nhập tên của bạn trước khi gửi.');
      return;
    }
    if (cleanMsg.length < 3) {
      setQuickFeedback('Lời chúc cần ít nhất 3 ký tự.');
      return;
    }

    setSendingQuick(true);
    setQuickFeedback(null);

    const entry: RealtimeWishEntry = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      message: cleanMsg,
      createdAt: Date.now(),
    };
    await postWish(entry);

    setSendingQuick(false);
    setQuickMessage('');
    setComposerExpanded(false);
    setQuickFeedback('Đã gửi lời chúc thành công ♥');
    window.setTimeout(() => setQuickFeedback(null), 2800);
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

      {/* 3. Global Floating Control Bar + Quick Wish Messaging Bar + Small Gift Box */}
      <div className="pointer-events-none fixed right-0 bottom-3 left-0 z-40 flex flex-col items-center px-2.5 pb-[env(safe-area-inset-bottom)] sm:right-5 sm:bottom-5 sm:left-auto sm:items-end sm:px-0">
        {/* Feedback toast or compact Name drawer when composing a quick wish */}
        <AnimatePresence>
          {envelopeOpened && (composerExpanded || quickFeedback) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-auto mb-2 w-full max-w-[390px] rounded-2xl border border-[#D8B36A]/70 bg-[#FFFDF8]/96 px-4 py-3 shadow-[0_14px_34px_rgba(73,48,35,0.2)] backdrop-blur-md"
            >
              {composerExpanded && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#8F1728] uppercase">
                      Gửi lời chúc nhanh
                    </span>
                    <button
                      type="button"
                      onClick={() => setComposerExpanded(false)}
                      aria-label="Thu gọn khung nhập tên"
                      className="rounded-full p-1 text-[#6F5140] hover:bg-[#F5EBD8]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="Tên của bạn *"
                    aria-label="Tên người gửi lời chúc nhanh"
                    className="w-full border-b border-[#D8B36A] bg-transparent py-1.5 text-xs text-[#493023] placeholder:text-[#6F5140]/55 focus:border-[#8F1728] focus:outline-none"
                  />
                </div>
              )}
              {quickFeedback && (
                <p
                  className={`text-xs font-medium ${
                    composerExpanded ? 'mt-2' : ''
                  } text-[#8F1728]`}
                >
                  {quickFeedback}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Dock */}
        <div className="pointer-events-auto flex w-full max-w-[400px] items-center gap-1.5 rounded-full border border-[#D8B36A]/65 bg-[#FFFDF8]/95 p-1.5 shadow-[0_12px_32px_rgba(73,48,35,0.18)] backdrop-blur-md sm:w-auto sm:min-w-[380px]">
          {/* Music Toggle */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Mở nhạc nền'}
            title={isPlaying ? 'Tạm dừng nhạc nền' : 'Mở nhạc nền'}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
              isPlaying
                ? 'bg-[#8F1728] text-[#FFFDF8]'
                : 'bg-[#F5EBD8] text-[#8F1728] hover:bg-[#EADBC0]'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Music className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Quick Wish / Messaging Input Bar (when invitation is open) */}
          {envelopeOpened ? (
            <form
              onSubmit={handleQuickWishSubmit}
              className="flex min-w-0 flex-1 items-center gap-1 rounded-full border border-[#D8B36A]/45 bg-[#F5EBD8]/60 py-1 pr-1 pl-3"
            >
              <input
                type="text"
                value={quickMessage}
                onFocus={() => setComposerExpanded(true)}
                onChange={(e) => setQuickMessage(e.target.value)}
                placeholder="Gửi lời chúc..."
                aria-label="Nhập lời chúc nhanh"
                className="min-w-0 flex-1 bg-transparent text-xs text-[#493023] placeholder:text-[#6F5140]/65 focus:outline-none"
              />
              <button
                type="submit"
                disabled={sendingQuick}
                aria-label="Gửi lời chúc"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8F1728] text-[#FFFDF8] transition-colors hover:bg-[#680E1B] disabled:opacity-50"
              >
                <Send className="h-3 w-3" />
              </button>
            </form>
          ) : (
            <span className="px-2 text-[11px] font-medium text-[#493023]">
              {isPlaying ? 'Đang phát nhạc nền' : 'Mở nhạc nền'}
            </span>
          )}

          {/* Small Red & Gold Gift Box Button right beside the wish bar */}
          {envelopeOpened && (
            <button
              type="button"
              onClick={() => setGiftOpen(true)}
              aria-label="Mở hộp quà mừng cưới"
              title="Hộp quà mừng cưới"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8B36A] bg-[#8F1728] text-[#ECD5A4] shadow-xs transition-transform hover:scale-105 active:scale-95"
            >
              <Gift className="h-4 w-4" />
            </button>
          )}

          {/* Chapter Navigation Drawer Button */}
          {envelopeOpened && (
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label={`Mục lục: ${activeChapterObj.label}`}
              title={`Chương hiện tại: ${activeChapterObj.label}`}
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#D8B36A]/50 bg-[#FFFDF8] px-2.5 text-[11px] font-medium text-[#493023] transition-colors hover:border-[#8F1728] hover:text-[#8F1728]"
            >
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#8F1728]" />
              <span className="hidden max-w-[92px] truncate sm:inline">
                {activeChapterObj.label}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* 4. Quick Gift QR Modal */}
      <AnimatePresence>
        {giftOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ transform: 'translate3d(0, 0, 0)' }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#493023]/65 p-4 backdrop-blur-xs"
            onClick={() => setGiftOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="ivory-silk-texture relative w-full max-w-sm border border-[#D8B36A]/75 p-6 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setGiftOpen(false)}
                aria-label="Đóng hộp quà"
                className="absolute top-3 right-3 rounded-full p-1.5 text-[#493023]/75 hover:bg-[#D8B36A]/20"
              >
                <X className="h-4 w-4" />
              </button>

              {WEDDING_DATA.gifts.accounts.map((acc) => (
                <div key={acc.id} className="flex flex-col items-center">
                  <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#8F1728] uppercase">
                    {acc.role}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#493023]">
                    {acc.ownerName}
                  </h3>
                  <p className="text-xs text-[#6F5140]">
                    {acc.bankName} · {acc.branch}
                  </p>
                  <div className="my-4 w-44 overflow-hidden border border-[#D8B36A]/65 bg-[#FFFDF8] p-2 shadow-sm sm:w-48">
                    <img
                      src={acc.qrImage}
                      alt={`Mã QR Vietcombank ${acc.ownerName} - ${acc.accountNumber}`}
                      className="aspect-square h-auto w-full object-contain"
                    />
                  </div>
                  <p className="font-sans text-base font-semibold tracking-wider text-[#493023]">
                    {acc.accountNumber}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyAccount(acc.id, acc.accountNumber)}
                    className="mt-4 inline-flex items-center gap-1.5 border border-[#8F1728] bg-[#8F1728] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#FFFDF8] uppercase transition-colors hover:bg-[#680E1B]"
                  >
                    {copiedId === acc.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Sao chép số tài khoản</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Mobile & Tablet One-Handed Chapter Navigation Drawer */}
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
