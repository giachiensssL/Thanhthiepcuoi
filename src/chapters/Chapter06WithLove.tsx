import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Gift, Heart, Send } from 'lucide-react';
import { WEDDING_DATA, type GuestbookEntry } from '../data/weddingData';
import {
  CinnabarSeal,
  CornerFiligree,
  FloralDivider,
  FloatingPetals,
  SongHyCrest,
} from '../components/Ornaments';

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

const RSVP_STORAGE_KEY = 'hyduyen_demo_rsvp_v1';
const WISHES_STORAGE_KEY = 'hyduyen_demo_wishes_v1';

/** Crisp vector QR matrix for demo bank transfer card */
const DemoBankQrSvg: React.FC<{ seed: string }> = ({ seed }) => {
  // Deterministic geometric pattern based on seed string
  const size = 15;
  const cells: boolean[] = [];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 4 && c < 4;
      const inTopRight = r < 4 && c >= size - 4;
      const inBottomLeft = r >= size - 4 && c < 4;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r < 4 ? r : r - (size - 4);
        const lc = c < 4 ? c : c - (size - 4);
        cells.push(lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr === 1 && lc === 1) || (lr === 2 && lc === 2));
      } else {
        hash = (hash * 1664525 + 1013904223) >>> 0;
        cells.push((hash & 1) === 1);
      }
    }
  }

  return (
    <svg viewBox="0 0 150 150" className="h-28 w-28 border border-[#D8B36A]/60 bg-[#FFFDF8] p-2" aria-label="Mã QR chuyển khoản mẫu">
      {cells.map((filled, idx) =>
        filled ? (
          <rect
            key={idx}
            x={(idx % size) * 10}
            y={Math.floor(idx / size) * 10}
            width="9"
            height="9"
            fill="#493023"
          />
        ) : null,
      )}
    </svg>
  );
};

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
      submittedAt: new Date().toLocaleDateString('vi-VN'),
    };
    setSubmittedRsvp(record);
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage unavailable ignored cleanly
    }
  };

  // B. Guestbook State
  const [wishes, setWishes] = useState<GuestbookEntry[]>(() => {
    try {
      const raw = localStorage.getItem(WISHES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GuestbookEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return WEDDING_DATA.initialWishes;
  });
  const [wishName, setWishName] = useState(guestName);
  const [wishText, setWishText] = useState('');
  const [wishError, setWishError] = useState<string | null>(null);

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishName.trim() || wishText.trim().length < 5) {
      setWishError('Vui lòng điền tên và lời chúc ít nhất 5 ký tự.');
      return;
    }
    setWishError(null);
    const newEntry: GuestbookEntry = {
      id: `wish-${Date.now()}`,
      name: wishName.trim(),
      message: wishText.trim(),
      date: new Date().toLocaleDateString('vi-VN'),
      isDemo: false,
    };
    const next = [newEntry, ...wishes];
    setWishes(next);
    setWishText('');
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  // C. Wedding Gift Box State (3-step reveal: ribbon untie -> lid open -> QR & accounts)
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
      aria-label="Chương 06: Xác nhận tham dự, Lưu bút & Mừng cưới"
      className="ivory-silk-texture paper-grain relative overflow-hidden"
    >
      <div className="mx-auto max-w-[740px] px-4 py-14 sm:px-8 sm:py-22">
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

        {/* A. RSVP + B. Guestbook Unified Editorial Flow */}
        <div className="mt-10 grid gap-8 sm:mt-12 sm:gap-10">
          {/* A. RSVP Form */}
          <div className="relative border border-[#D8B36A]/65 bg-[#FFFDF8] p-5 shadow-[0_18px_42px_rgba(73,48,35,0.08)] sm:p-8">
            <CornerFiligree className="absolute top-2 left-2 h-8 w-8" />
            <CornerFiligree className="absolute right-2 bottom-2 h-8 w-8 rotate-180" />

            <div className="flex items-center justify-between border-b border-[#D8B36A]/40 pb-3">
              <div>
                <p className="font-display text-xs tracking-[0.26em] text-[#8F1728] uppercase">
                  RSVP · CONFIRM YOUR ATTENDANCE
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#493023]">
                  Xác Nhận Tham Dự
                </h3>
              </div>
              <span className="border border-[#D8B36A]/60 bg-[#F5EBD8] px-2 py-0.5 text-[10px] tracking-wider text-[#6F5140]">
                Demo Local
              </span>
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
                  (Trạng thái Demo được lưu tạm trên trình duyệt của bạn — {submittedRsvp.submittedAt})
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
                    Lời nhắn riêng (Lưu ý món ăn, lời chúc...)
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

          {/* B. Guestbook – Leave Your Wishes */}
          <div className="relative border border-[#D8B36A]/65 bg-[#FFFDF8] p-5 shadow-[0_18px_42px_rgba(73,48,35,0.08)] sm:p-8">
            <div className="flex items-start justify-between border-b border-[#D8B36A]/40 pb-3">
              <div>
                <p className="font-display text-xs tracking-[0.26em] text-[#8F1728] uppercase">
                  GUESTBOOK · LEAVE YOUR WISHES
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#493023]">
                  Sổ Lưu Bút Ngày Cưới
                </h3>
              </div>
              <CinnabarSeal className="h-11 w-11 shrink-0 opacity-90" label="LƯU BÚT" />
            </div>

            <form onSubmit={handleWishSubmit} className="mt-5 space-y-4" noValidate>
              <input
                type="text"
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
                placeholder="Tên của bạn"
                aria-label="Tên người gửi lời chúc"
                className="w-full border-b border-[#D8B36A] bg-transparent py-2 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
              />
              <textarea
                rows={2}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Viết lời chúc phúc dành cho cô dâu & chú rể..."
                aria-label="Nội dung lời chúc"
                className="w-full resize-none border-b border-[#D8B36A] bg-transparent py-2 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
              />
              {wishError && (
                <p role="alert" className="text-xs font-medium text-[#8F1728]">
                  {wishError}
                </p>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 border border-[#8F1728] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#8F1728] uppercase transition-colors hover:bg-[#8F1728] hover:text-[#FFFDF8]"
              >
                <Heart className="h-3.5 w-3.5" />
                <span>Gửi Lời Chúc</span>
              </button>
            </form>

            {/* Wishes Ledger List */}
            <div className="mt-6 max-h-72 space-y-4 overflow-y-auto pr-1">
              {wishes.map((w) => (
                <article
                  key={w.id}
                  className="border-b border-[#D8B36A]/35 pb-3.5 last:border-b-0"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-serif text-sm font-semibold text-[#493023]">
                      {w.name}
                    </h4>
                    <span className="shrink-0 text-[11px] text-[#6F5140]">{w.date}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#493023]/90">{w.message}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* C. Wedding Gift (3D Imperial Red Box & Antique Gold Ribbon) */}
        <div className="mt-16 border border-[#D8B36A]/65 bg-[#FFFDF8]/90 px-5 py-10 text-center sm:px-10 sm:py-14">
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

          {/* Interactive 3D Gift Box */}
          <div className="perspective-1600 mt-14 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setGiftOpened((v) => !v)}
              aria-expanded={giftOpened}
              aria-label={giftOpened ? 'Đóng hộp quà mừng cưới' : 'Mở hộp quà mừng cưới'}
              className="group relative flex h-40 w-44 cursor-pointer flex-col items-center justify-end focus:outline-none"
            >
              {/* 3D Gift Lid + Bow */}
              <motion.div
                animate={{
                  rotateX: giftOpened ? -115 : 0,
                  y: giftOpened ? -26 : 0,
                  opacity: giftOpened ? 0.85 : 1,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="preserve-3d relative z-20 h-10 w-44 origin-top rounded-t-sm border border-[#D8B36A]/75 bg-gradient-to-b from-[#9F1D30] to-[#8F1728] shadow-md"
              >
                {/* Gold Bow Knot */}
                <motion.div
                  animate={{ scale: giftOpened ? 0.4 : 1, opacity: giftOpened ? 0 : 1 }}
                  transition={{ duration: 0.35 }}
                  className="absolute -top-5 left-1/2 flex -translate-x-1/2 items-center justify-center"
                >
                  <span className="h-5 w-7 -rotate-12 rounded-full border-2 border-[#D8B36A] bg-[#ECD5A4]/25" />
                  <span className="h-3 w-3 rounded-full bg-[#D8B36A]" />
                  <span className="h-5 w-7 rotate-12 rounded-full border-2 border-[#D8B36A] bg-[#ECD5A4]/25" />
                </motion.div>
                {/* Horizontal ribbon on lid */}
                <div className="mx-auto h-full w-4 bg-gradient-to-r from-[#B08B42] via-[#ECD5A4] to-[#B08B42]" />
              </motion.div>

              {/* Gift Box Base */}
              <div className="red-silk-texture relative z-10 flex h-28 w-40 items-center justify-center border border-[#D8B36A]/65 shadow-[0_18px_36px_rgba(73,48,35,0.28)]">
                {/* Vertical gold ribbon */}
                <motion.div
                  animate={{ scaleX: giftOpened ? 0 : 1, opacity: giftOpened ? 0 : 1 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-y-0 w-4 bg-gradient-to-r from-[#B08B42] via-[#ECD5A4] to-[#B08B42]"
                />
                {/* Horizontal gold ribbon */}
                <motion.div
                  animate={{ scaleY: giftOpened ? 0 : 1, opacity: giftOpened ? 0 : 1 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-x-0 h-3 bg-gradient-to-b from-[#ECD5A4] to-[#B08B42]"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <Gift className="h-6 w-6 text-[#ECD5A4]" />
                  <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#FFFDF8] uppercase">
                    {giftOpened ? 'Đóng Hộp' : 'Mở Hộp Quà'}
                  </span>
                </div>
              </div>
            </button>

            {/* Bank Details & QR revealed when opened */}
            <AnimatePresence>
              {giftOpened && (
                <motion.div
                  initial={{ height: 0, opacity: 0, y: 12 }}
                  animate={{ height: 'auto', opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: 8 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 w-full overflow-hidden"
                >
                  <p className="mx-auto mb-5 max-w-xl border border-[#D8B36A]/50 bg-[#F5EBD8] px-3 py-2 text-[11px] text-[#6F5140]">
                    {WEDDING_DATA.gifts.demoNotice}
                  </p>

                  <div className="grid gap-6 md:grid-cols-2">
                    {WEDDING_DATA.gifts.accounts.map((acc) => (
                      <div
                        key={acc.id}
                        className="ivory-silk-texture flex flex-col items-center border border-[#D8B36A]/65 p-6 text-center"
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

                        <div className="my-4">
                          <DemoBankQrSvg seed={acc.accountNumber} />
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

      {/* D. THANK YOU FINALE (Extra bottom clearance for floating mobile nav bar) */}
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
