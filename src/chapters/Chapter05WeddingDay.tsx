import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Heart, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CornerFiligree, FloralDivider } from '../components/Ornaments';

gsap.registerPlugin(ScrollTrigger);

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function getCountdown(targetIso: string): CountdownParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, passed: false };
}

const WEEKDAY_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

interface Chapter05WeddingDayProps {
  guestName?: string;
  guestNote?: string;
  hideMapEmbed?: boolean;
}

export const Chapter05WeddingDay: React.FC<Chapter05WeddingDayProps> = ({
  guestName,
  guestNote,
  hideMapEmbed = false,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdown(WEDDING_DATA.ceremony.isoDate),
  );
  const [showDirections, setShowDirections] = useState(false);

  // Accurate December 2026 Monday-first calendar grid
  const calendarCells = useMemo(() => {
    const year = Number(WEDDING_DATA.ceremony.year);
    const monthIdx = Number(WEDDING_DATA.ceremony.month) - 1; // 11 = Dec
    const firstDay = new Date(year, monthIdx, 1).getDay(); // 0=Sun..6=Sat
    const mondayOffset = (firstDay + 6) % 7; // Mon=0..Sun=6
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
    const cells: Array<number | null> = Array.from({ length: mondayOffset }, () => null);
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push(d);
    }
    return cells;
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(WEDDING_DATA.ceremony.isoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (calendarRef.current) {
        gsap.fromTo(
          calendarRef.current,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: calendarRef.current, start: 'top 82%', once: true },
          },
        );
      }

      const scheduleSteps = gsap.utils.toArray<HTMLElement>('.schedule-step-item');
      gsap.fromTo(
        scheduleSteps,
        { opacity: 0, x: -18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.schedule-list-wrap', start: 'top 80%', once: true },
        },
      );

      if (mapRef.current) {
        gsap.fromTo(
          mapRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: mapRef.current, start: 'top 84%', once: true },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const markedDay = Number(WEDDING_DATA.ceremony.day);

  return (
    <section
      id="chapter-05"
      ref={sectionRef}
      aria-label="Chương 05: Thông tin ngày cưới"
      className="paper-grain relative overflow-hidden bg-[#FFFDF8] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-[740px]">
        {/* Header */}
        <header className="mx-auto max-w-xl text-center">
          <p className="font-display text-[11px] tracking-[0.32em] text-[#8F1728] uppercase sm:text-xs">
            CHAPTER V · OUR SPECIAL DAY
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[0.04em] text-[#493023] sm:text-5xl">
            {WEDDING_DATA.ceremony.eventTitle}
          </h2>
          <FloralDivider className="mx-auto mt-4 h-6 w-44 sm:w-48" color="#D8B36A" accent="#E9A6A0" />
        </header>

        {/* A. Couple & Family (Symmetric 2-column Ceremonial Layout on all devices) */}
        <div className="mt-10 border-y border-[#D8B36A]/50 py-8 sm:mt-12 sm:py-10">
          <div className="grid grid-cols-2 gap-3 text-center sm:gap-10">
            <div className="space-y-1 border-r border-[#D8B36A]/35 pr-2 sm:space-y-1.5 sm:pr-6">
              <p className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#8F1728] uppercase sm:text-xs sm:tracking-[0.26em]">
                {WEDDING_DATA.families.groomSide.title}
              </p>
              <p className="pt-1 font-serif text-xs font-medium text-[#493023] sm:text-base">
                {WEDDING_DATA.families.groomSide.father}
              </p>
              <p className="font-serif text-xs font-medium text-[#493023] sm:text-base">
                {WEDDING_DATA.families.groomSide.mother}
              </p>
              <p className="pt-1 text-[10px] leading-snug text-[#6F5140] sm:text-xs">
                {WEDDING_DATA.families.groomSide.address}
              </p>
            </div>

            <div className="space-y-1 pl-2 sm:space-y-1.5 sm:pl-4">
              <p className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#8F1728] uppercase sm:text-xs sm:tracking-[0.26em]">
                {WEDDING_DATA.families.brideSide.title}
              </p>
              <p className="pt-1 font-serif text-xs font-medium text-[#493023] sm:text-base">
                {WEDDING_DATA.families.brideSide.father}
              </p>
              <p className="font-serif text-xs font-medium text-[#493023] sm:text-base">
                {WEDDING_DATA.families.brideSide.mother}
              </p>
              {WEDDING_DATA.families.brideSide.address && (
                <p className="pt-1 text-[10px] text-[#6F5140] sm:text-xs">
                  {WEDDING_DATA.families.brideSide.address}
                </p>
              )}
            </div>
          </div>

          {/* Official Invitation Wording (Nội dung lời mời) */}
          <div className="mx-auto mt-8 max-w-2xl border border-[#D8B36A]/45 bg-[#F5EBD8]/50 px-4 py-7 text-center sm:mt-10 sm:px-8 sm:py-8">
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#8F1728] uppercase">
              {WEDDING_DATA.ceremony.invitationBlock.heading}
            </p>
            {guestName && (
              <p className="mt-2 font-display text-2xl font-semibold tracking-wide text-[#493023] sm:text-3xl">
                {guestName}
              </p>
            )}
            <p className="mt-2 text-sm text-[#493023]">
              {WEDDING_DATA.ceremony.invitationBlock.intro}
            </p>
            {guestNote && (
              <p className="mx-auto mt-2 max-w-md font-serif text-xs italic text-[#6F5140]">
                “{guestNote}”
              </p>
            )}

            <div className="mt-5 space-y-1">
              <p className="font-script text-4xl leading-[1.2] text-[#9E2E3C] sm:text-5xl">
                {WEDDING_DATA.couple.groom.fullName}
              </p>
              <p className="font-display text-3xl font-bold italic text-[#9E2E3C] sm:text-4xl">
                &amp;
              </p>
              <p className="font-script text-4xl leading-[1.2] text-[#9E2E3C] sm:text-5xl">
                {WEDDING_DATA.couple.bride.fullName}
              </p>
            </div>

            <p className="mt-5 text-xs tracking-[0.14em] text-[#6F5140] uppercase">
              {WEDDING_DATA.ceremony.invitationBlock.leadTime}
            </p>
            <p className="mt-2 font-display text-xl font-semibold tracking-[0.14em] text-[#8F1728] uppercase sm:text-2xl">
              {WEDDING_DATA.ceremony.timeDisplayUpper}
            </p>
            <p className="mt-1 font-display text-3xl font-semibold tracking-[0.16em] text-[#493023] sm:text-4xl">
              {WEDDING_DATA.ceremony.slashDate}
            </p>
            <p className="mt-1 font-serif text-xs italic text-[#6F5140] sm:text-sm">
              {WEDDING_DATA.ceremony.lunarNote}
            </p>

            <div className="mt-5 border-t border-[#D8B36A]/35 pt-4">
              <p className="text-sm font-semibold text-[#493023]">{WEDDING_DATA.venue.name}</p>
              <p className="mt-1 text-xs text-[#6F5140] sm:text-sm">{WEDDING_DATA.venue.address}</p>
              <p className="mt-3 font-serif text-xs italic text-[#8F1728]">
                {WEDDING_DATA.ceremony.invitationBlock.closing}
              </p>
            </div>
          </div>
        </div>

        {/* B & C. Artistic December 2026 Calendar + Real-time Countdown (Unified editorial stack) */}
        <div className="mt-10 grid gap-8 sm:mt-14">
          {/* C. Tấm Lịch Tháng 12/2026 Mỹ Thuật */}
          <div
            ref={calendarRef}
            className="ivory-silk-texture relative flex flex-col items-center justify-between border border-[#D8B36A]/70 px-5 py-8 text-center shadow-[0_18px_45px_rgba(73,48,35,0.08)] sm:px-7"
          >
            <CornerFiligree className="absolute top-2.5 left-2.5 h-8 w-8" />
            <CornerFiligree className="absolute top-2.5 right-2.5 h-8 w-8 rotate-90" />
            <CornerFiligree className="absolute bottom-2.5 left-2.5 h-8 w-8 -rotate-90" />
            <CornerFiligree className="absolute right-2.5 bottom-2.5 h-8 w-8 rotate-180" />

            <div className="w-full">
              <p className="font-display text-xs tracking-[0.28em] text-[#8F1728] uppercase">
                SAVE THE DATE · {WEDDING_DATA.ceremony.dayOfWeekUpper}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[0.12em] text-[#493023] uppercase">
                {WEDDING_DATA.ceremony.monthTitle}
              </h3>
              <p className="mt-0.5 font-serif text-xs italic text-[#6F5140]">
                (Âm lịch: {WEDDING_DATA.ceremony.lunarDate})
              </p>
            </div>

            {/* Monthly Grid for December 2026 */}
            <div className="my-5 w-full max-w-xs border-y border-[#D8B36A]/45 py-4">
              <div className="grid grid-cols-7 gap-1 pb-2 text-[11px] font-semibold tracking-wider text-[#8F1728]">
                {WEEKDAY_HEADERS.map((wd) => (
                  <span key={wd}>{wd}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-y-1.5 text-xs">
                {calendarCells.map((dayNum, idx) => {
                  if (dayNum === null) {
                    return <span key={`empty-${idx}`} />;
                  }
                  const isWeddingDay = dayNum === markedDay;
                  return (
                    <div key={dayNum} className="flex items-center justify-center py-0.5">
                      {isWeddingDay ? (
                        <span
                          className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#8F1728] font-display text-sm font-bold text-[#FFFDF8] shadow-[0_0_0_2px_#D8B36A]"
                          title="Ngày Lễ Thành Hôn: 14/12/2026"
                        >
                          {dayNum}
                          <Heart className="absolute -top-1 -right-1 h-3 w-3 fill-[#D8B36A] text-[#D8B36A]" />
                        </span>
                      ) : (
                        <span className="font-sans text-[#493023]/80">{dayNum}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="font-display text-base font-semibold tracking-[0.18em] text-[#8F1728]">
              {WEDDING_DATA.ceremony.timeLabel} · {WEDDING_DATA.ceremony.displayDate}
            </p>
          </div>

          {/* B. Real-time Countdown */}
          <div className="red-silk-texture paper-grain relative flex flex-col items-center justify-center border border-[#D8B36A]/65 px-4 py-9 text-center text-[#FFFDF8] sm:px-6 sm:py-10">
            <p className="font-display text-xs tracking-[0.3em] text-[#ECD5A4] uppercase">
              COUNTDOWN TO FOREVER
            </p>
            <p className="mt-1 font-display text-xl tracking-[0.12em] text-[#FFFDF8]">
              {WEDDING_DATA.ceremony.displayDate}
            </p>

            {countdown.passed ? (
              <div className="mt-5 space-y-2">
                <p className="font-display text-3xl text-[#FFFDF8]">
                  Hành Trình Trăm Năm Đã Khởi Đầu
                </p>
                <p className="font-serif text-sm italic text-[#ECD5A4]">
                  Cảm ơn bạn đã trở thành một phần ký ức tuyệt đẹp của chúng mình.
                </p>
              </div>
            ) : (
              <>
                <div className="mt-6 grid w-full max-w-sm grid-cols-4 gap-1.5 sm:gap-4">
                  {[
                    { value: countdown.days, label: 'Ngày' },
                    { value: countdown.hours, label: 'Giờ' },
                    { value: countdown.minutes, label: 'Phút' },
                    { value: countdown.seconds, label: 'Giây' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="min-w-0 border border-[#D8B36A]/45 bg-[#680E1B]/55 px-1.5 py-3 sm:px-2 sm:py-3.5"
                    >
                      <span className="block font-display text-2xl font-semibold tabular-nums text-[#FFFDF8] sm:text-4xl">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="mt-1 block text-[10px] tracking-[0.14em] text-[#ECD5A4] uppercase sm:tracking-[0.18em]">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 font-serif text-xs italic text-[#ECD5A4]">
                  Cùng đếm ngược từng khoảnh khắc đến giờ cử hành Lễ Thành Hôn
                </p>
              </>
            )}
          </div>
        </div>

        {/* D. Wedding Schedule */}
        <div className="schedule-list-wrap mt-16 border-t border-[#D8B36A]/45 pt-14">
          <div className="text-center">
            <p className="font-display text-xs tracking-[0.3em] text-[#8F1728] uppercase">
              TIMELINE OF THE DAY
            </p>
            <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#493023]">
              Lịch Trình Hôn Lễ
            </h3>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
            {WEDDING_DATA.ceremony.schedule.map((item) => (
              <div
                key={item.time}
                className="schedule-step-item flex items-start gap-4 border-l-2 border-[#D8B36A] bg-[#F5EBD8]/45 py-4 pr-4 pl-5"
              >
                <span className="shrink-0 font-display text-2xl font-semibold tracking-wider text-[#8F1728]">
                  {item.time}
                </span>
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#493023]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#6F5140]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* E. Wedding Location & Interactive Map (unified column) */}
        <div ref={mapRef} className="mt-14 border border-[#D8B36A]/55 bg-[#F5EBD8]/55 p-4 sm:p-8">
          <div className="grid items-center gap-6">
            <div>
              <div className="aspect-[16/10] overflow-hidden border border-[#D8B36A]/45">
                <img
                  src={WEDDING_DATA.venue.image}
                  alt={WEDDING_DATA.venue.imageAlt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: WEDDING_DATA.venue.objectPosition }}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div>
              <p className="font-display text-xs tracking-[0.28em] text-[#8F1728] uppercase">
                WEDDING VENUE
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#493023]">
                {WEDDING_DATA.venue.name}
              </h3>
              <p className="mt-1 font-serif text-sm italic text-[#6F5140]">
                {WEDDING_DATA.venue.subName}
              </p>
              <div className="mt-4 flex items-start gap-2.5 text-sm text-[#493023]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8F1728]" />
                <span>{WEDDING_DATA.venue.address}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setShowDirections((v) => !v)}
                  className="inline-flex items-center gap-2 border border-[#8F1728] bg-[#8F1728] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FFFDF8] uppercase transition-colors hover:bg-[#680E1B]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{showDirections ? 'Ẩn chỉ dẫn' : 'Xem đường đi'}</span>
                </button>

                <a
                  href={WEDDING_DATA.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#D8B36A] bg-[#FFFDF8] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#493023] uppercase transition-colors hover:bg-[#EADBC0]"
                >
                  <span>Mở Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8F1728]" />
                </a>
              </div>

              <AnimatePresence>
                {showDirections && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-5 space-y-2 border-t border-[#D8B36A]/40 pt-4 text-xs leading-relaxed text-[#493023]">
                      {WEDDING_DATA.venue.directions.map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-semibold text-[#8F1728]">0{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Embedded Google Maps Street View / Location */}
          <div className="relative z-0 mt-6 h-64 isolate overflow-hidden border border-[#D8B36A]/45 bg-[#EADBC0] sm:h-80">
            {!hideMapEmbed && (
              <iframe
                title="Địa điểm thực tế Lễ Thành Hôn – Bản Giang Ma, Xã Tả Lèng, Lai Châu"
                src={WEDDING_DATA.venue.embedUrl}
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
              />
            )}
          </div>
        </div>
      </div>

      {/* Transition 05 Bridge: Wax seal connector into Chapter 06 */}
      <div className="pointer-events-none mt-8 flex flex-col items-center gap-1.5" aria-hidden="true">
        <div className="h-6 w-[1px] bg-[#D8B36A]/70" />
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8B36A] bg-[#8F1728] font-serif text-xs text-[#ECD5A4]">
          囍
        </span>
        <div className="h-6 w-[1px] bg-[#D8B36A]/70" />
      </div>
    </section>
  );
};
