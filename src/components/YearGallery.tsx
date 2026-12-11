import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { YearGallery as YearGalleryData } from '../content/yearGalleries';

const fullSrc = (year: number, file: string) => `/images/${year}/${file}`;
const thumbSrc = (year: number, file: string) => `/images/${year}/thumb/${file}`;

function Carousel({
  year,
  photos,
  startIndex,
  onClose,
}: {
  year: number;
  photos: string[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const touchX = useRef<number | null>(null);
  const total = photos.length;

  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose, prev, next]);

  // Stop the page behind the carousel from scrolling
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  // Preload neighbours so next/prev feels instant
  useEffect(() => {
    [(index + 1) % total, (index - 1 + total) % total].forEach((i) => {
      const img = new Image();
      img.src = fullSrc(year, photos[i]);
    });
  }, [index, total, year, photos]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  const navBtn =
    'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-black/50 text-white text-2xl font-bold transition-colors hover:bg-white/30 cursor-pointer';

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.92)' }}
      onClick={onClose}
      data-testid="carousel-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${year} photo carousel`}
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white text-2xl font-bold transition-colors hover:bg-red-600 cursor-pointer"
        aria-label="Close carousel"
      >
        &times;
      </button>
      <div className="absolute top-4 left-4 z-10 text-white/80 text-sm font-semibold" data-testid="carousel-counter">
        {year} &middot; {index + 1} / {total}
      </div>

      <button
        className={`${navBtn} left-2 md:left-6`}
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        aria-label="Previous photo"
      >
        &#8249;
      </button>
      <button
        className={`${navBtn} right-2 md:right-6`}
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        aria-label="Next photo"
      >
        &#8250;
      </button>

      <img
        key={photos[index]}
        src={fullSrc(year, photos[index])}
        alt={`${year} event photo ${index + 1} of ${total}`}
        className="max-w-full max-h-[85vh] object-contain px-14 md:px-20 select-none"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        data-testid="carousel-image"
      />
    </div>,
    document.body
  );
}

export default function YearGallery({ gallery }: { gallery: YearGalleryData }) {
  const { year, photos } = gallery;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <section aria-label={`${year} photos`}>
      <p className="text-gray-500 mb-6">
        {photos.length} photos from {year}. Tap any photo to browse.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {photos.map((file, i) => (
          <button
            key={file}
            className="gallery-card rounded-lg overflow-hidden shadow-sm cursor-pointer bg-gray-100 aspect-square"
            onClick={() => setOpenIndex(i)}
            aria-label={`Open ${year} photo ${i + 1}`}
          >
            <img
              src={thumbSrc(year, file)}
              alt={`${year} event photo ${i + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
      {openIndex !== null && (
        <Carousel year={year} photos={photos} startIndex={openIndex} onClose={close} />
      )}
    </section>
  );
}
