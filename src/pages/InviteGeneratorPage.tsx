import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Plus, Sparkles, Trash2 } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { CornerFiligree, FloralDivider, SongHyCrest } from '../components/Ornaments';

interface CreatedInvite {
  id: string;
  guestName: string;
  customNote: string;
  url: string;
  createdAt: string;
}

const INVITES_STORAGE_KEY = 'hyduyen_created_invites_v1';

export const InviteGeneratorPage: React.FC<{ onBackToWedding: () => void }> = ({
  onBackToWedding,
}) => {
  const [guestName, setGuestName] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [savedList, setSavedList] = useState<CreatedInvite[]>(() => {
    try {
      const raw = localStorage.getItem(INVITES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CreatedInvite[]) : [];
    } catch {
      return [];
    }
  });

  const baseOrigin = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/`;
  }, []);

  const previewUrl = useMemo(() => {
    const clean = guestName.trim();
    if (!clean) return baseOrigin;
    const params = new URLSearchParams();
    params.set('guest', clean);
    if (customNote.trim()) {
      params.set('note', customNote.trim());
    }
    return `${baseOrigin}?${params.toString()}`;
  }, [baseOrigin, customNote, guestName]);

  const handleSaveInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = guestName.trim();
    if (clean.length < 2) {
      setError('Vui lòng nhập tên khách mời (ít nhất 2 ký tự).');
      return;
    }
    setError(null);
    const entry: CreatedInvite = {
      id: `inv-${Date.now()}`,
      guestName: clean,
      customNote: customNote.trim(),
      url: previewUrl,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) +
        ' · ' +
        new Date().toLocaleDateString('vi-VN'),
    };
    const next = [entry, ...savedList];
    setSavedList(next);
    setGuestName('');
    setCustomNote('');
    try {
      localStorage.setItem(INVITES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage failure
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard error
    }
  };

  const handleRemove = (id: string) => {
    const next = savedList.filter((item) => item.id !== id);
    setSavedList(next);
    try {
      localStorage.setItem(INVITES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const buildShareMessage = (name: string, url: string, note?: string) => {
    const extra = note ? `\n${note}` : '';
    return `Trân trọng kính mời ${name} tới dự Lễ Thành Hôn của ${WEDDING_DATA.couple.groom.fullName} & ${WEDDING_DATA.couple.bride.fullName} vào hồi ${WEDDING_DATA.ceremony.timeLabel} – ${WEDDING_DATA.ceremony.dayOfWeek} (${WEDDING_DATA.ceremony.slashDate}) tại ${WEDDING_DATA.venue.address}.${extra}\n\nXem thiệp cưới online tại:\n${url}`;
  };

  return (
    <div className="ivory-silk-texture paper-grain min-h-dvh px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        {/* Top Bar */}
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToWedding}
            className="inline-flex items-center gap-2 border border-[#D8B36A]/70 bg-[#FFFDF8] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#493023] uppercase transition-colors hover:border-[#8F1728] hover:text-[#8F1728]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Về thiệp chính</span>
          </button>
          <span className="font-display text-xs tracking-[0.24em] text-[#8F1728] uppercase">
            {WEDDING_DATA.brand.name} · {WEDDING_DATA.brand.hanzi}
          </span>
        </div>

        {/* Main Card */}
        <div className="relative border border-[#D8B36A]/65 bg-[#FFFDF8] p-6 shadow-[0_20px_50px_rgba(73,48,35,0.1)] sm:p-10">
          <CornerFiligree className="absolute top-2.5 left-2.5 h-8 w-8" />
          <CornerFiligree className="absolute top-2.5 right-2.5 h-8 w-8 rotate-90" />

          <div className="text-center">
            <SongHyCrest className="mx-auto h-12 w-12" fillColor="#8F1728" />
            <p className="mt-3 font-display text-xs tracking-[0.28em] text-[#8F1728] uppercase">
              GUEST INVITATION STUDIO
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#493023] sm:text-4xl">
              Tạo Thiệp Mời Riêng Cho Từng Khách
            </h1>
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#6F5140] sm:text-sm">
              Nhập tên từng khách mời để tạo đường dẫn cá nhân hóa cho thiệp cưới của{' '}
              <span className="font-semibold text-[#8F1728]">
                {WEDDING_DATA.couple.groom.fullName} &amp; {WEDDING_DATA.couple.bride.fullName}
              </span>
              .
            </p>
            <FloralDivider className="mx-auto mt-4 h-6 w-44" color="#D8B36A" accent="#E9A6A0" />
          </div>

          <form onSubmit={handleSaveInvite} className="mt-8 space-y-5" noValidate>
            <div>
              <label
                htmlFor="invite-guest-name"
                className="block text-xs font-medium tracking-[0.14em] text-[#493023] uppercase"
              >
                Tên khách mời hiển thị trên thiệp *
              </label>
              <input
                id="invite-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Ví dụ: Anh Minh & Chị Lan / Gia đình Bác Hùng / Bạn Thảo"
                className="mt-1.5 w-full border-b border-[#D8B36A] bg-transparent py-2.5 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="invite-guest-note"
                className="block text-xs font-medium tracking-[0.14em] text-[#493023] uppercase"
              >
                Lời nhắn riêng cho khách (Tùy chọn)
              </label>
              <input
                id="invite-guest-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Ví dụ: Rất mong anh chị thu xếp thời gian đến chung vui cùng tụi em!"
                className="mt-1.5 w-full border-b border-[#D8B36A] bg-transparent py-2.5 text-sm text-[#493023] placeholder:text-[#6F5140]/50 focus:border-[#8F1728] focus:outline-none"
              />
            </div>

            {/* Live Link Preview */}
            {guestName.trim() && (
              <div className="border border-[#D8B36A]/55 bg-[#F5EBD8]/65 p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8F1728] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Đường dẫn thiệp riêng
                </p>
                <p className="mt-1.5 break-all font-mono text-xs text-[#493023]">{previewUrl}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'live-link',
                        buildShareMessage(guestName.trim(), previewUrl, customNote.trim()),
                      )
                    }
                    className="inline-flex items-center gap-1.5 border border-[#8F1728] bg-[#8F1728] px-3.5 py-2 text-xs font-medium text-[#FFFDF8] transition-colors hover:bg-[#680E1B]"
                  >
                    {copiedId === 'live-link' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Đã sao chép link</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Sao chép link</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'live-msg',
                        buildShareMessage(guestName.trim(), previewUrl, customNote.trim()),
                      )
                    }
                    className="inline-flex items-center gap-1.5 border border-[#D8B36A] bg-[#FFFDF8] px-3.5 py-2 text-xs font-medium text-[#493023] transition-colors hover:bg-[#EADBC0]"
                  >
                    {copiedId === 'live-msg' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8F1728]" />
                        <span>Đã sao chép tin nhắn</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#8F1728]" />
                        <span>Sao chép lời mời gửi Zalo</span>
                      </>
                    )}
                  </button>
                  <a
                    href={previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#D8B36A] bg-[#FFFDF8] px-3.5 py-2 text-xs font-medium text-[#493023] transition-colors hover:bg-[#EADBC0]"
                  >
                    <span>Mở xem thử</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#8F1728]" />
                  </a>
                </div>
              </div>
            )}

            {error && (
              <p role="alert" className="text-xs font-medium text-[#8F1728]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 bg-[#8F1728] py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FFFDF8] uppercase transition-colors hover:bg-[#680E1B]"
            >
              <Plus className="h-4 w-4" />
              <span>Lưu Vào Danh Sách Khách Mời</span>
            </button>
          </form>

          {/* Saved Guest Invites List */}
          {savedList.length > 0 && (
            <div className="mt-10 border-t border-[#D8B36A]/45 pt-7">
              <h2 className="font-display text-2xl font-semibold text-[#493023]">
                Danh Sách Thiệp Đã Tạo ({savedList.length})
              </h2>
              <div className="mt-4 space-y-3">
                {savedList.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 border border-[#D8B36A]/45 bg-[#F5EBD8]/45 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="font-serif text-sm font-semibold text-[#493023]">
                        {item.guestName}
                      </p>
                      {item.customNote && (
                        <p className="mt-0.5 text-xs italic text-[#6F5140]">“{item.customNote}”</p>
                      )}
                      <p className="mt-1 truncate font-mono text-[11px] text-[#6F5140]">
                        {item.url}
                      </p>
                    </div>
                    <div className="flex flex-wrap shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            item.id,
                            buildShareMessage(item.guestName, item.url, item.customNote),
                          )
                        }
                        className="inline-flex items-center gap-1 border border-[#8F1728] bg-[#8F1728] px-3 py-1.5 text-[11px] font-medium text-[#FFFDF8] transition-colors hover:bg-[#680E1B]"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Đã chép link</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Chép link</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `${item.id}-msg`,
                            buildShareMessage(item.guestName, item.url, item.customNote),
                          )
                        }
                        className="inline-flex items-center gap-1 border border-[#D8B36A] bg-[#FFFDF8] px-3 py-1.5 text-[11px] font-medium text-[#493023] transition-colors hover:bg-[#EADBC0]"
                      >
                        {copiedId === `${item.id}-msg` ? (
                          <>
                            <Check className="h-3 w-3 text-[#8F1728]" />
                            <span>Đã chép lời mời</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 text-[#8F1728]" />
                            <span>Sao chép lời mời gửi Zalo</span>
                          </>
                        )}
                      </button>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Mở thiệp của ${item.guestName}`}
                        className="border border-[#D8B36A] bg-[#FFFDF8] p-1.5 text-[#493023] hover:text-[#8F1728]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Xóa ${item.guestName}`}
                        className="border border-[#D8B36A]/60 bg-[#FFFDF8] p-1.5 text-[#6F5140] hover:text-[#8F1728]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
