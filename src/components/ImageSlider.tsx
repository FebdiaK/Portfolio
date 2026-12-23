
import { useEffect, useState, type TouchEvent, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, FolderGit2, Images } from 'lucide-react';
import type { Lang } from '../types/portfolio';

interface ImageSliderProps {
  images: string[];
  alt: string;
  lang: Lang;
  badge?: string;
  enableZoom?: boolean;
  fit?: 'cover' | 'contain';
  onImageClick?: () => void;
  showThumbnails?: boolean;
}

export function ImageSlider({
  images,
  alt,
  lang,
  badge,
  enableZoom = false,
  fit = 'cover',
  onImageClick,
  showThumbnails = false,
}: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const validList = images.filter(Boolean);
  const imageKey = validList.join('|');

  useEffect(() => {
    setCurrentIndex(0);
    setBrokenMap({});
  }, [imageKey]);

  const safeIndex =
    validList.length > 0 ? currentIndex % validList.length : 0;

  const activeSrc = validList[safeIndex];
  const isBroken = activeSrc ? Boolean(brokenMap[activeSrc]) : true;

  const goPrev = (event?: MouseEvent<HTMLButtonElement>) => {
    event?.stopPropagation();

    if (validList.length <= 1) return;

    setCurrentIndex((prev) =>
      prev === 0 ? validList.length - 1 : prev - 1,
    );
  };

  const goNext = (event?: MouseEvent<HTMLButtonElement>) => {
    event?.stopPropagation();

    if (validList.length <= 1) return;

    setCurrentIndex((prev) =>
      prev === validList.length - 1 ? 0 : prev + 1,
    );
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.touches[0].clientX);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null || validList.length <= 1) {
      setTouchStartX(null);
      return;
    }

    const diffX = touchStartX - event.changedTouches[0].clientX;

    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        setCurrentIndex((prev) =>
          prev === validList.length - 1 ? 0 : prev + 1,
        );
      } else {
        setCurrentIndex((prev) =>
          prev === 0 ? validList.length - 1 : prev - 1,
        );
      }
    }

    setTouchStartX(null);
  };

  const imageContent = !isBroken && activeSrc ? (
    <img
      key={activeSrc}
      src={activeSrc}
      alt={`${alt} - ${safeIndex + 1}`}
      onError={() =>
        setBrokenMap((prev) => ({ ...prev, [activeSrc]: true }))
      }
      className={`h-full w-full transition-transform duration-500 ease-out ${
        fit === 'contain' ? 'object-contain' : 'object-cover'
      } ${enableZoom ? 'group-hover/slider:scale-105' : ''}`}
    />
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-600 dark:text-slate-600">
      <FolderGit2
        aria-hidden="true"
        className="h-9 w-9 text-sky-500/70"
      />
      <span className="font-mono text-xs">{activeSrc || alt}</span>
    </div>
  );

  return (
    <div className="space-y-3">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group/slider relative aspect-video w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-100 dark:border-slate-800 dark:bg-slate-950"
      >
        {onImageClick ? (
          <button
            type="button"
            onClick={onImageClick}
            aria-label={
              lang === 'es'
                ? `Ver imágenes de ${alt}`
                : `View images of ${alt}`
            }
            className="absolute inset-0 z-0 h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            {imageContent}
          </button>
        ) : (
          imageContent
        )}

        {badge && (
          <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-md bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-sky-400 backdrop-blur-xs">
            {badge}
          </span>
        )}

        {validList.length > 1 && (
          <span className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-1 font-mono text-xs text-slate-200 backdrop-blur-xs">
            <Images
              aria-hidden="true"
              className="h-3.5 w-3.5 text-sky-400"
            />
            {safeIndex + 1}/{validList.length}
          </span>
        )}

        {validList.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={
                lang === 'es' ? 'Imagen anterior' : 'Previous image'
              }
              className="absolute top-1/2 left-2.5 z-10 -translate-y-1/2 rounded-full border border-slate-700/80 bg-slate-950/80 p-1.5 text-white opacity-90 transition hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:opacity-0 sm:group-hover/slider:opacity-100"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={
                lang === 'es' ? 'Imagen siguiente' : 'Next image'
              }
              className="absolute top-1/2 right-2.5 z-10 -translate-y-1/2 rounded-full border border-slate-700/80 bg-slate-950/80 p-1.5 text-white opacity-90 transition hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:opacity-0 sm:group-hover/slider:opacity-100"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>

            <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/75 px-2.5 py-1 backdrop-blur-xs">
              {validList.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={
                    lang === 'es'
                      ? `Ir a la imagen ${idx + 1}`
                      : `Go to image ${idx + 1}`
                  }
                  aria-pressed={idx === safeIndex}
                  className={`h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    idx === safeIndex
                      ? 'w-4 bg-sky-400'
                      : 'w-1.5 bg-slate-400/60 hover:bg-slate-200'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {showThumbnails && validList.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {validList.map((imgUrl, idx) => (
            <button
              key={`thumb-${imgUrl}-${idx}`}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={
                lang === 'es'
                  ? `Seleccionar imagen ${idx + 1}`
                  : `Select image ${idx + 1}`
              }
              aria-pressed={idx === safeIndex}
              className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border bg-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                idx === safeIndex
                  ? 'border-sky-500 ring-2 ring-sky-500/30'
                  : 'border-slate-300 opacity-75 hover:opacity-100 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <img
                src={imgUrl}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
