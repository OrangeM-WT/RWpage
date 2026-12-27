import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { PLACES, PlaceEntry } from '../data/worldData';
import { ResilientImage } from './ResilientImage';

export function WorldSection() {
  const [expandedPlace, setExpandedPlace] = useState<PlaceEntry | null>(null);

  useEffect(() => {
    if (!expandedPlace) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedPlace(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedPlace]);

  return (
    <section id="world" className="border-b border-white/[0.1] bg-[#070C1B]/68 backdrop-blur-md py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#8CB4D2] tabular-nums">01</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F5F4EF] sm:text-4xl">
              주요 장소
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A4A7B0]">
            이야기가 펼쳐지는 핵심 무대입니다. 각 장소의 이미지를 누르면 크게 감상할 수 있습니다.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {PLACES.map((place) => (
            <article key={place.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => setExpandedPlace(place)}
                aria-label={`${place.name} 이미지 크게 보기`}
                className="group relative overflow-hidden rounded-sm border border-white/[0.1] bg-[#14161B] text-left cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={place.image}
                    alt={place.imageAlt}
                    fallbackTitle={place.name}
                    fallbackSubtitle={place.tagline}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#0B0C0F]/75 text-[#ECEAE4] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#8CB4D2] tabular-nums">
                    {place.index}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#F5F4EF]">
                    {place.name}
                  </h3>
                </div>
              </div>

              <p className="mt-1.5 text-xs text-[#8CB4D2]">{place.tagline}</p>

              <p className="mt-3 text-sm leading-[1.8] text-[#C8C6BE]">{place.description}</p>

              <dl className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.08] pt-3">
                {place.details.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 py-2.5 text-xs sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-[#8D9099] shrink-0">{item.label}</dt>
                    <dd className="text-[#ECEAE4] sm:text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>

      {expandedPlace && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedPlace.name} 확대 이미지`}
          onClick={() => setExpandedPlace(null)}
        >
          <div
            className="w-full max-w-5xl rounded-sm border border-white/15 bg-[#12141A] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
              <div className="flex items-baseline gap-3">
                <h3 className="font-serif text-lg font-semibold text-[#F5F4EF]">
                  {expandedPlace.name}
                </h3>
                <span className="text-xs text-[#9B9EA6]">{expandedPlace.tagline}</span>
              </div>
              <button
                type="button"
                onClick={() => setExpandedPlace(null)}
                aria-label="닫기"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 text-[#A4A7B0] hover:bg-white/5 hover:text-[#ECEAE4] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#0B0C0F]">
              <ResilientImage
                src={expandedPlace.image}
                alt={expandedPlace.imageAlt}
                fallbackTitle={expandedPlace.name}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <p className="border-t border-white/[0.08] px-5 py-3.5 text-xs leading-relaxed text-[#B8B6AF]">
              {expandedPlace.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
