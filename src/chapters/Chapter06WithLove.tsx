import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Copy, Gift, Heart, MessageCircleHeart, Send } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  CinnabarSeal,
  CornerFiligree,
  FloralDivider,
  FloatingPetals,
  SongHyCrest,
} from '../components/Ornaments';
import {
  fetchWishes,
  formatRelativeTime,
  loadLocalWishes,
  postWish,
  subscribeRealtimeWishes,
  type RealtimeWishEntry,
} from '../services/guestbookService';

interface Chapter06WithLoveProps {
  guestName: string;
}

interface RsvpRecord {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  note: string;
  submittedAt: string;
}

const RSVP_STORAGE_KEY = 'hyduyen_rsvp_record_v1';

export const Chapter06WithLove: React.FC<Chapter06WithLoveProps> = ({ guestName }) => {
  // A. RSVP State
  const [rsvpName, setRsvpName] = useState(guestName);
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpError, setRsvpError] = useState<string | null>(null);
  const [submittedRsvp, setSubmittedRsvp] = useState<RsvpRecord | null>(() => {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpRecord) : null;
    } catch {
      return null;
    }
  });

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = rsvpName.trim();
    if (cleanName.length < 2) {
      setRsvpError('Vui lòng nhập họ và tên của bạn để cô dâu chú rể ghi nhận.');
      return;
    }
    setRsvpError(null);
    const record: RsvpRecord = {
      name: cleanName,
      attending,
      guests: attending === 'yes' ? guestCount : 0,
      note: rsvpNote.trim(),
      submittedAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }) +
        ' · ' +
        new Date().toLocaleDateString('vi-VN'),
    };
    setSubmittedRsvp(record);
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // ignore
    }
  };

  // B. Real-Time Comments & Wishes (zero demo guest data)
  const [wishes, setWishes] = useState<RealtimeWishEntry[]>(() => loadLocalWishes());
  const [wishName, setWishName] = useState(guestName);
  const [wishRelation, setWishRelation] = useState('');
  const [wishText, setWishText] = useState('');
  const [wishError, setWishError] = useState<string | null>(null);
  const [submittingWish, setSubmittingWish] = useState(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  // Live ticker every 15s for relative timestamps ("Vừa xong" -> "1 phút trước" -> ...)
  useEffect(() => {
    const tick = window.setInterval(() => setNowMs(Date.now()), 15000);
    return () => window.clearInterval(tick);
  }, []);

  // Load & subscribe to real-time updates (BroadcastChannel / storage / optional API)
  useEffect(() => {
    let active = true;
    void fetchWishes().then((list) => {
      if (active) setWishes(list);
    });
    const unsub = subscribeRealtimeWishes((list) => {
      if (active) setWishes(list);
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (wishName.trim().length < 2 || wishText.trim().length < 3) {
      setWishError('Vui lòng nhập tên và bình luận / lời chúc của bạn.');
      return;
    }
    setWishError(null);
    setSubmittingWish(true);

    const newEntry: RealtimeWishEntry = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: wishName.trim(),
      relation: wishRelation.trim() || undefined,
      message: wishText.trim(),
      createdAt: Date.now(),
    };

    const updated = await postWish(newEntry);
    setWishes(updated);
    setNowMs(Date.now());
    setWishText('');
    setSubmittingWish(false);
  };

  // C. Wedding Gift Box State
  const [giftOpened, setGiftOpened] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyAccount = async (id: string, acc: string) => {
    try {
      await navigator.clipboard.writeText(acc.replace(/\s+/g, ''));
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="chapter-06"
      aria-label="Chương 06: Xác nhận tham dự, Bình luận & Mừng cưới"
      className="ivory-silk-texture paper-grain relative overflow-hidden"
    >
      <div className="mx-auto max-w-[740px] px-4 py-12 sm:px-8 sm:py-16">
        {/* Chapter Header */}
        <header className="mx-auto max-w-xl text-center">
          <p className="font-display text-[11px] tracking-[0.32em] text-[#8F1728] uppercase sm:text-xs">
            CHAPTER VI · WITH LOVE
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.04em] text-[#493023] sm:text-5xl">
            Hồi Đáp &amp; Lưu Bút
          </h2>
          <p className="mt-2.5 font-serif text-xs italic text-[#6F5140] sm:text-sm">
            Khép lại cuốn nhật ký tình yêu bằng sự hiện diện và những lời chúc phúc chân thành
          </p>
          <FloralDivider className="mx-auto mt-4 h-6 w-44 sm:mt-5 sm:w-48" color="#D8B36A" accent="#E9A6A0" />
        </header>

        {/* A. RSVP + B. Real-Time Comments & Wishes */}
        <div className="mt-10 grid gap-8 sm:mt-12 sm:gap-10">
          {/* A. RSVP Form */}
          <div className="relative border border-[#D8B36A]/65 bg-[#FFFDF8] p-5 shadow-[0_18px_42px_rgba(73,48,35,0.08)] sm:p-8">
            <CornerFiligree className="absolute top-2 left-2 h-8 w-8" />
            <CornerFiligree className="absolute right-2 bottom-2 h-8 w-8 rotate-180" />

            <div className="border-b border-[#D8B36A]/40 pb-3">
              <p className="font-display text-xs tracking-[0.26em] text-[#8F1728] uppercase">
                RSVP · CONFIRM YOUR ATTENDANCE
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#493023]">
                Xác Nhận Tham Dự
              </h3>
            </div>

            {submittedRsvp ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 space-y-4 border border-[#D8B36A]/50 bg-[#F5EBD8]/65 p-5 text-center"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#8F1728] text-[#FFFDF8]">
                  <Check className="h-5 w-5" />
                </div>
                <h4 className="font-display text-2xl font-semibold text-[#493023]">
                  Cảm ơn {submittedRsvp.name}
                </h4>
                <p className="text-sm leading-relaxed text-[#493023]">
                  {submittedRsvp.attending === 'yes'
                    ? `Chúng mình đã ghi nhận bạn sẽ tham dự cùng ${submittedRsvp.guests} khách mời vào hồi ${WEDDING_DATA.ceremony.timeLabel} ngày ${WEDDING_DATA.ceremony.slashDate}.`
                    : 'Rất tiếc khi bạn không thể chung vui trực tiếp. Chúng mình vẫn luôn trân trọng tình cảm của bạn.'}
                </p>
                {submittedRsvp.note && (
                  <p className="font-serif text-xs italic text-[#6F5140]">
                    Lời nhắn: “{submittedRsvp.note}”
                  </p>
                )}
                <p className="text-[11px] text-[#6F5140]/85">
                  Đã ghi nhận lúc {submittedRsvp.submittedAt}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRsvp(null)}
                  className="border-b border-[#8F1728] pb-0.5 text-xs font-medium tracking-[0.14em] text-[#8F1728] uppercase"
                >
                  Cập nhật lại thông tin
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="mt-6 space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-medium tracking-[0.14em] text-[#493023] uppercase"
                  >
                    Họ và tên khách mời *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Nhập họ và tên của bạn"
                    className="mt-1.5 w-full border-b border-[#D8B36A] bg-transparent py-2.5 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium tracking-[0.14em] text-[#493023] uppercase">
                    Xác nhận tham dự *
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                        attending === 'yes'
                          ? 'border-[#8F1728] bg-[#8F1728] text-[#FFFDF8]'
                          : 'border-[#D8B36A]/65 bg-[#F5EBD8]/45 text-[#493023] hover:border-[#8F1728]'
                      }`}
                    >
                      ✓ Tôi sẽ tham dự
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                        attending === 'no'
                          ? 'border-[#8F1728] bg-[#8F1728] text-[#FFFDF8]'
                          : 'border-[#D8B36A]/65 bg-[#F5EBD8]/45 text-[#493023] hover:border-[#8F1728]'
                      }`}
                    >
                      Rất tiếc, tôi không thể tham dự
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <div>
                    <label
                      htmlFor="rsvp-count"
                      className="block text-xs font-medium tracking-[0.14em] text-[#493023] uppercase"
                    >
                      Số người tham dự
                    </label>
                    <select
                      id="rsvp-count"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="mt-1.5 w-full border-b border-[#D8B36A] bg-transparent py-2.5 text-sm text-[#493023] focus:border-[#8F1728] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} khách
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="block text-xs font-medium tracking-[0.14em] text-[#493023] uppercase"
                  >
                    Lời nhắn riêng
                  </label>
                  <textarea
                    id="rsvp-note"
                    rows={3}
                    value={rsvpNote}
                    onChange={(e) => setRsvpNote(e.target.value)}
                    placeholder={`Gửi lời nhắn nhỏ đến ${WEDDING_DATA.couple.groom.shortName} & ${WEDDING_DATA.couple.bride.shortName}...`}
                    className="mt-1.5 w-full resize-none border-b border-[#D8B36A] bg-transparent py-2 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
                  />
                </div>

                {rsvpError && (
                  <p role="alert" className="text-xs font-medium text-[#8F1728]">
                    {rsvpError}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 bg-[#8F1728] py-3.5 text-xs font-semibold tracking-[0.22em] text-[#FFFDF8] uppercase transition-colors hover:bg-[#680E1B]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Gửi Xác Nhận</span>
                </button>
              </form>
            )}
          </div>

          {/* B. Real-Time Comments & Wishes (Zero Demo Data) */}
          <div className="relative border border-[#D8B36A]/65 bg-[#FFFDF8] p-5 shadow-[0_18px_42px_rgba(73,48,35,0.08)] sm:p-8">
            <div className="flex items-start justify-between border-b border-[#D8B36A]/40 pb-3">
              <div>
                <p className="font-display text-xs tracking-[0.26em] text-[#8F1728] uppercase">
                  GUESTBOOK · BÌNH LUẬN &amp; LỜI CHÚC
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#493023]">
                  Gửi Lời Chúc Trực Tiếp
                </h3>
              </div>
              <CinnabarSeal className="h-11 w-11 shrink-0 opacity-90" label="LƯU BÚT" />
            </div>

            <form onSubmit={handleWishSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={wishName}
                  onChange={(e) => setWishName(e.target.value)}
                  placeholder="Tên của bạn *"
                  aria-label="Tên người gửi lời chúc"
                  className="w-full border-b border-[#D8B36A] bg-transparent py-2 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
                />
                <input
                  type="text"
                  value={wishRelation}
                  onChange={(e) => setWishRelation(e.target.value)}
                  placeholder="Bạn cô dâu / chú rể / Họ hàng (tùy chọn)"
                  aria-label="Mối quan hệ"
                  className="w-full border-b border-[#D8B36A] bg-transparent py-2 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
                />
              </div>

              <textarea
                rows={3}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder={`Viết bình luận hoặc lời chúc gửi ${WEDDING_DATA.couple.groom.shortName} & ${WEDDING_DATA.couple.bride.shortName}...`}
                aria-label="Nội dung bình luận và lời chúc"
                className="w-full resize-none border-b border-[#D8B36A] bg-transparent py-2 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
              />
              {wishError && (
                <p role="alert" className="text-xs font-medium text-[#8F1728]">
                  {wishError}
                </p>
              )}
              <button
                type="submit"
                disabled={submittingWish}
                className="inline-flex items-center gap-2 border border-[#8F1728] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#8F1728] uppercase transition-colors hover:bg-[#8F1728] hover:text-[#FFFDF8] disabled:opacity-60"
              >
                <Heart className="h-3.5 w-3.5" />
                <span>{submittingWish ? 'Đang gửi...' : 'Gửi Bình Luận & Lời Chúc'}</span>
              </button>
            </form>

            {/* Real-Time Comments Stream */}
            <div className="mt-7 border-t border-[#D8B36A]/35 pt-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#493023]">
                  <MessageCircleHeart className="h-3.5 w-3.5 text-[#8F1728]" />
                  <span>Lời chúc đã gửi ({wishes.length})</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#6F5140]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8F1728]" />
                  Thời gian thực
                </span>
              </div>

              {wishes.length === 0 ? (
                <div className="border border-dashed border-[#D8B36A]/60 bg-[#F5EBD8]/40 px-4 py-6 text-center">
                  <p className="font-serif text-xs italic text-[#6F5140] sm:text-sm">
                    Chưa có bình luận nào — hãy là người đầu tiên gửi lời chúc phúc tới{' '}
                    {WEDDING_DATA.couple.groom.shortName} &amp; {WEDDING_DATA.couple.bride.shortName}.
                  </p>
                </div>
              ) : (
                <div className="max-h-80 space-y-4 overflow-y-auto pr-1">
                  {wishes.map((w) => {
                    const { relative, exact } = formatRelativeTime(w.createdAt, nowMs);
                    return (
                      <motion.article
                        key={w.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border-b border-[#D8B36A]/35 pb-3.5 last:border-b-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <h4 className="font-serif text-sm font-semibold text-[#493023]">
                              {w.name}
                            </h4>
                            {w.relation && (
                              <span className="rounded-full bg-[#F5EBD8] px-2 py-0.5 text-[10px] text-[#6F5140]">
                                {w.relation}
                              </span>
                            )}
                          </div>
                          <span
                            title={exact}
                            className="inline-flex shrink-0 items-center gap-1 text-[11px] text-[#6F5140]"
                          >
                            <Clock className="h-3 w-3 text-[#B08B42]" />
                            {relative}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#493023]/90 sm:text-sm">
                          {w.message}
                        </p>
                      </motion.article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* C. Wedding Gift (3D Imperial Red Box & Antique Gold Ribbon) */}
        <div className="mt-14 border border-[#D8B36A]/65 bg-[#FFFDF8]/90 px-5 py-10 text-center sm:px-10 sm:py-14">
          <p className="font-display text-xs tracking-[0.3em] text-[#8F1728] uppercase">
            WEDDING GIFT · HỘP QUÀ MỪNG CƯỚI
          </p>
          <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#493023]">
            Gửi Trao Tâm Tình
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#6F5140] sm:text-sm">
            Nếu quý vị ở xa và mong muốn gửi món quà chúc phúc đến đôi uyên ương, xin hãy chạm vào
            hộp quà hỷ sự bên dưới.
          </p>

          <div className="perspective-1600 mt-16 flex flex-col items-center sm:mt-18">
            <button
              type="button"
              onClick={() => setGiftOpened((v) => !v)}
              aria-expanded={giftOpened}
              aria-label={giftOpened ? 'Đóng hộp quà mừng cưới' : 'Mở hộp quà mừng cưới'}
              className="group relative flex h-48 w-56 cursor-pointer flex-col items-center justify-end focus:outline-none"
            >
              {/* Soft warm gold ambient glow behind gift box */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-4 bottom-2 h-32 rounded-full bg-[radial-gradient(circle,rgba(216,179,106,0.38)_0%,transparent_70%)] blur-xl transition-opacity duration-500 ${
                  giftOpened ? 'opacity-100' : 'opacity-60 group-hover:opacity-95'
                }`}
              />

              {/* 3D Sculpted Crimson Lacquer Lid + Satin Gold Bow */}
              <motion.div
                animate={{
                  rotateX: giftOpened ? -115 : 0,
                  y: giftOpened ? -14 : 0,
                  opacity: giftOpened ? 0.88 : 1,
                }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="preserve-3d relative z-20 h-12 w-52 origin-top rounded-t-md border border-[#ECD5A4]/80 bg-gradient-to-b from-[#A91E32] via-[#8F1728] to-[#680E1B] shadow-[0_10px_24px_rgba(73,48,35,0.28)]"
              >
                {/* Gold bevel highlight line */}
                <div className="pointer-events-none absolute inset-x-2 top-1.5 h-[1px] bg-[#ECD5A4]/45" />

                {/* Sculpted Double-Loop Satin Gold Bow */}
                <motion.div
                  animate={{ scale: giftOpened ? 0.35 : 1, opacity: giftOpened ? 0 : 1 }}
                  transition={{ duration: 0.35 }}
                  className="absolute -top-7 left-1/2 flex -translate-x-1/2 items-end justify-center"
                >
                  <span className="h-6 w-9 -rotate-18 rounded-full border-2 border-[#ECD5A4] bg-gradient-to-br from-[#F4DFB2] via-[#D8B36A] to-[#9E7830] shadow-md" />
                  <span className="z-10 -mx-2 h-4 w-4 rounded-full border border-[#FFFDF8]/70 bg-gradient-to-b from-[#F4DFB2] to-[#B08B42] shadow-sm" />
                  <span className="h-6 w-9 rotate-18 rounded-full border-2 border-[#ECD5A4] bg-gradient-to-bl from-[#F4DFB2] via-[#D8B36A] to-[#9E7830] shadow-md" />
                </motion.div>

                {/* Vertical satin gold ribbon across lid */}
                <div className="mx-auto h-full w-5 bg-gradient-to-r from-[#A8823A] via-[#F2DCA9] to-[#A8823A] shadow-inner" />
              </motion.div>

              {/* Beveled Imperial Red Velvet / Lacquer Base */}
              <div className="red-silk-texture relative z-10 flex h-32 w-48 items-center justify-center rounded-b-md border border-[#D8B36A]/80 shadow-[0_22px_42px_rgba(73,48,35,0.32)] transition-transform duration-300 group-hover:-translate-y-0.5">
                {/* Inner recessed antique-gold filigree frame */}
                <div className="pointer-events-none absolute inset-2 border border-[#D8B36A]/40" />

                {/* Unfastening horizontal & vertical satin gold ribbons */}
                <motion.div
                  animate={{ scaleX: giftOpened ? 0 : 1, opacity: giftOpened ? 0 : 1 }}
                  transition={{ duration: 0.38 }}
                  className="absolute inset-y-0 w-5 bg-gradient-to-r from-[#A8823A] via-[#F2DCA9] to-[#A8823A]"
                />
                <motion.div
                  animate={{ scaleY: giftOpened ? 0 : 1, opacity: giftOpened ? 0 : 1 }}
                  transition={{ duration: 0.38 }}
                  className="absolute inset-x-0 top-6 h-3.5 bg-gradient-to-b from-[#F2DCA9] via-[#D8B36A] to-[#A8823A]"
                />

                {/* Raised Gold Song Hỷ Clasp Medallion */}
                <div className="relative z-10 flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-[#F4DFB2] bg-[radial-gradient(circle_at_35%_30%,#F6E4BA_0%,#D8B36A_55%,#9C762F_100%)] shadow-[0_6px_16px_rgba(32,4,8,0.45)]">
                  <span className="font-serif text-lg font-bold text-[#680E1B]">囍</span>
                </div>
              </div>

              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#8F1728] uppercase">
                <Gift className="h-3.5 w-3.5" />
                <span>{giftOpened ? 'Đóng Hộp Quà' : 'Chạm Mở Hộp Quà'}</span>
              </span>
            </button>

            <AnimatePresence>
              {giftOpened && (
                <motion.div
                  initial={{ height: 0, opacity: 0, y: 12 }}
                  animate={{ height: 'auto', opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: 8 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 w-full overflow-hidden"
                >
                  <div className="mx-auto max-w-sm">
                    {WEDDING_DATA.gifts.accounts.map((acc) => (
                      <div
                        key={acc.id}
                        className="ivory-silk-texture flex flex-col items-center border border-[#D8B36A]/65 p-5 text-center shadow-[0_14px_34px_rgba(73,48,35,0.1)] sm:p-6"
                      >
                        <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#8F1728] uppercase">
                          {acc.role}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-semibold text-[#493023]">
                          {acc.ownerName}
                        </h4>
                        <p className="text-xs text-[#6F5140]">
                          {acc.bankName} · {acc.branch}
                        </p>

                        <div className="my-4 w-44 overflow-hidden border border-[#D8B36A]/65 bg-[#FFFDF8] p-2 shadow-sm sm:w-48">
                          <img
                            src={acc.qrImage}
                            alt={`Mã QR Vietcombank ${acc.ownerName} - ${acc.accountNumber}`}
                            loading="lazy"
                            decoding="async"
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
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* D. THANK YOU FINALE */}
      <footer className="red-silk-texture paper-grain relative overflow-hidden px-5 pt-18 pb-28 text-center text-[#FFFDF8] sm:pt-24 sm:pb-32">
        <FloatingPetals count={10} tone="red" />

        <div className="relative z-10 mx-auto max-w-xl">
          <SongHyCrest className="mx-auto h-20 w-20" fillColor="#D8B36A" />

          <h2 className="mt-6 font-display text-5xl font-medium italic tracking-wide text-[#FFFDF8] sm:text-6xl">
            {WEDDING_DATA.thankYou.title}
          </h2>

          <FloralDivider className="mx-auto my-5 h-6 w-48" color="#D8B36A" accent="#E9A6A0" />

          <p className="font-serif text-sm leading-relaxed text-[#F5EBD8] sm:text-base">
            {WEDDING_DATA.thankYou.message}
          </p>

          <p className="mt-8 font-script text-3xl leading-snug text-[#ECD5A4] sm:text-5xl">
            {WEDDING_DATA.couple.groom.shortName} &amp; {WEDDING_DATA.couple.bride.shortName}
          </p>
          <p className="mt-2 font-display text-base tracking-[0.28em] text-[#FFFDF8]/90">
            {WEDDING_DATA.ceremony.displayDate}
          </p>

          <div className="mt-10 border-t border-[#D8B36A]/30 pt-6 pb-8 text-[11px] tracking-[0.18em] text-[#ECD5A4]/80 uppercase">
            {WEDDING_DATA.brand.name} · {WEDDING_DATA.brand.tagline}
          </div>
        </div>
      </footer>
    </section>
  );
};
