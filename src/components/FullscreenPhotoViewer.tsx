import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

export interface ViewerPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle?: string;
}

interface FullscreenPhotoViewerProps {
  photos: ViewerPhotoItem[];
  activeIndex: number | null;
  onChangeIndex: (nextIndex: number | null) => void;
}

function getTouchDistance(t1: React.Touch, t2: React.Touch): number {
  return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}

export const FullscreenPhotoViewer: React.FC<FullscreenPhotoViewerProps> = ({
  photos,
  activeIndex,
  onChangeIndex,
}) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const pinchStartDist = useRef<number | null>(null);
  const pinchStartScale = useRef<number>(1);
  const panStart = useRef<{ x: number; y: number } | null>(null);
  const offsetStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const swipeStartX = useRef<number | null>(null);
  const lastTapRef = useRef<number>(0);

  const resetTransform = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    resetTransform();
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  }, [activeIndex, onChangeIndex, photos.length, resetTransform]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    resetTransform();
    onChangeIndex((activeIndex + 1) % photos.length);
  }, [activeIndex, onChangeIndex, photos.length, resetTransform]);

  // On-demand adjacent preloading only when viewer opens
  useEffect(() => {
    if (activeIndex === null || photos.length === 0) return;
    const prevIdx = (activeIndex - 1 + photos.length) % photos.length;
    const nextIdx = (activeIndex + 1) % photos.length;
    [prevIdx, nextIdx].forEach((idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = photos[idx].src;
    });
  }, [activeIndex, photos]);

  // Keyboard navigation
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetTransform();
        onChangeIndex(null);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goNext, goPrev, onChangeIndex, resetTransform]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      // Begin two-finger pinch-to-zoom
      setIsInteracting(true);
      swipeStartX.current = null;
      panStart.current = null;
      pinchStartDist.current = getTouchDistance(e.touches[0], e.touches[1]);
      pinchStartScale.current = scale;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        // Double-tap toggles quick zoom
        if (scale > 1.1) {
          resetTransform();
        } else {
          setScale(2.2);
          setOffset({ x: 0, y: 0 });
        }
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      if (scale > 1.02) {
        setIsInteracting(true);
        panStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        offsetStart.current = offset;
      } else {
        swipeStartX.current = e.touches[0].clientX;
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDist.current) {
      e.preventDefault();
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      const nextScale = Math.min(3.5, Math.max(1, pinchStartScale.current * (dist / pinchStartDist.current)));
      setScale(nextScale);
      if (nextScale <= 1.02) {
        setOffset({ x: 0, y: 0 });
      }
    } else if (e.touches.length === 1 && scale > 1.02 && panStart.current) {
      const dx = e.touches[0].clientX - panStart.current.x;
      const dy = e.touches[0].clientY - panStart.current.y;
      const maxPan = (scale - 1) * 160;
      setOffset({
        x: Math.max(-maxPan, Math.min(maxPan, offsetStart.current.x + dx)),
        y: Math.max(-maxPan, Math.min(maxPan, offsetStart.current.y + dy)),
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (pinchStartDist.current && e.touches.length < 2) {
      pinchStartDist.current = null;
    }
    if (e.touches.length === 0 && scale <= 1.02 && swipeStartX.current !== null) {
      const diff = e.changedTouches[0].clientX - swipeStartX.current;
      swipeStartX.current = null;
      if (Math.abs(diff) > 45) {
        if (diff < 0) goNext();
        else goPrev();
      }
    }
    if (e.touches.length === 0) {
      setIsInteracting(false);
    }
    panStart.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) < 4) return;
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setScale((prev) => {
      const next = Math.min(3.5, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next <= 1.02) setOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const currentPhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {activeIndex !== null && currentPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-between bg-[#493023]/95 p-4 text-[#FFFDF8] backdrop-blur-md select-none sm:p-8"
          onClick={() => {
            resetTransform();
            onChangeIndex(null);
          }}
        >
          {/* Top toolbar: counter + zoom controls + close */}
          <div
            className="flex w-full max-w-5xl items-center justify-between gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-display text-xs tracking-[0.25em] text-[#ECD5A4] uppercase">
              {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setScale((s) => {
                    const next = Math.max(1, Number((s - 0.5).toFixed(2)));
                    if (next <= 1.02) setOffset({ x: 0, y: 0 });
                    return next;
                  })
                }
                aria-label="Thu nhỏ ảnh"
                className="rounded-full border border-[#D8B36A]/45 p-2 text-[#FFFDF8] transition-colors hover:bg-[#8F1728]"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[42px] text-center text-[11px] tabular-nums text-[#ECD5A4]">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setScale((s) => Math.min(3.5, Number((s + 0.5).toFixed(2))))}
                aria-label="Phóng to ảnh"
                className="rounded-full border border-[#D8B36A]/45 p-2 text-[#FFFDF8] transition-colors hover:bg-[#8F1728]"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              {scale > 1.02 && (
                <button
                  type="button"
                  onClick={resetTransform}
                  aria-label="Đặt lại tỷ lệ ảnh"
                  className="rounded-full border border-[#D8B36A]/45 p-2 text-[#FFFDF8] transition-colors hover:bg-[#8F1728]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  resetTransform();
                  onChangeIndex(null);
                }}
                aria-label="Đóng trình xem ảnh"
                className="ml-1 rounded-full border border-[#D8B36A]/45 p-2 text-[#FFFDF8] transition-colors hover:bg-[#8F1728]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Image Stage with Pinch-Zoom & Swipe */}
          <div
            className="relative my-auto flex max-h-[74vh] w-full max-w-4xl touch-none items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onWheel={handleWheel}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Ảnh trước"
              className="absolute left-1 z-10 rounded-full border border-[#D8B36A]/40 bg-[#493023]/75 p-2.5 text-[#FFFDF8] hover:bg-[#8F1728] sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={currentPhoto.id}
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
                  transition: isInteracting ? 'none' : 'transform 0.2s ease-out',
                }}
                draggable={false}
                className="max-h-[72vh] w-auto max-w-full border border-[#D8B36A]/40 object-contain shadow-2xl"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={goNext}
              aria-label="Ảnh tiếp theo"
              className="absolute right-1 z-10 rounded-full border border-[#D8B36A]/40 bg-[#493023]/75 p-2.5 text-[#FFFDF8] hover:bg-[#8F1728] sm:right-2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Caption & Gesture Hint */}
          <div className="text-center" onClick={(e) => e.stopPropagation()}>
            <p className="font-serif text-sm italic text-[#F5EBD8] sm:text-base">
              {currentPhoto.caption}
            </p>
            <p className="mt-1 text-[11px] tracking-[0.16em] text-[#D8B36A] uppercase">
              Vuốt trái/phải để đổi ảnh · Chạm hai ngón tay hoặc cuộn để phóng to
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
