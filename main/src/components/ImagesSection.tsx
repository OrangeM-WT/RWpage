import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryImageItem } from '../types/archive';
import { WorkArtwork } from './WorkArtwork';

interface ImagesSectionProps {
  images: GalleryImageItem[];
}

export function ImagesSection({ images }: ImagesSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, images.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? images[lightboxIndex] ?? null : null;

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6DFD6] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#68625C]">
            표지 아트워크 · 키 비주얼 ·{' '}
            <span className="font-catalog font-semibold text-[#FF5A1F]">{images.length}</span>
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-bold tracking-[-0.025em] text-[#181619] sm:text-4xl">
            이미지
          </h1>
        </div>
        <p className="max-w-[50ch] text-sm leading-relaxed text-[#68625C]">
          이미지를 클릭하면 세로 원화를 전체 화면으로 크게 감상할 수 있습니다.
        </p>
      </div>

      {/* Portrait 3:4 Gallery Grid */}
      <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:gap-7">
        {images.map((item, idx) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-[#E6DFD6] bg-white shadow-[0_10px_24px_-18px_rgba(24,22,25,0.28)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5A1F]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative block aspect-[2/3] w-full overflow-hidden bg-[#F4EFE9] text-left cursor-pointer"
              aria-label={`${item.title} 크게 보기`}
            >
              <WorkArtwork
                src={item.imageUrl}
                alt={item.title}
                title={item.title}
                catalogNumber={String(idx + 1).padStart(2, '0')}
                genre={item.workTitle}
                fit={item.coverAspect === 'square' ? 'framed-square' : 'cover'}
                className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </button>
            <figcaption className="p-4">
              <div className="flex items-center gap-2 text-xs text-[#68625C]">
                <span className="truncate">{item.workTitle}</span>
                <span aria-hidden="true">·</span>
                <span className="font-catalog">{item.year}</span>
              </div>
              <p className="font-display mt-1 truncate text-[15px] font-bold text-[#181619]">
                {item.title}
              </p>
              {item.caption && (
                <p className="mt-0.5 line-clamp-1 text-xs text-[#8C837A]">
                  {item.caption}
                </p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181619]/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="이미지 뷰어 닫기"
            className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-white hover:bg-black/70 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)
                }
                aria-label="이전 이미지"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:bg-black/75 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
                aria-label="다음 이미지"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:bg-black/75 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="max-w-[720px] w-full">
            <div className="flex justify-center overflow-hidden rounded-2xl bg-black/60 p-2">
              <img
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-auto rounded-xl object-contain"
              />
            </div>
            <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs text-white/70">
                  {activeLightboxItem.workTitle} ·{' '}
                  <span className="font-catalog">{activeLightboxItem.year}</span>
                </p>
                <p className="font-display mt-1 text-xl font-bold text-white">
                  {activeLightboxItem.title}
                </p>
                {activeLightboxItem.caption && (
                  <p className="mt-1 text-sm text-white/70">
                    {activeLightboxItem.caption}
                  </p>
                )}
              </div>
              <span className="font-catalog text-xs text-[#FF5A1F]">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
