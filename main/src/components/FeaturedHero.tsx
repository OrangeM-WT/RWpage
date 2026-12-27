import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { WorkItem } from '../types/archive';
import { normalizeExternalUrl } from '../utils/url';
import { WorkArtwork } from './WorkArtwork';

interface FeaturedHeroProps {
  featuredWorks: WorkItem[];
  onSelectWork: (work: WorkItem) => void;
}

const SLIDE_INTERVAL_MS = 5000;

export function FeaturedHero({
  featuredWorks,
  onSelectWork,
}: FeaturedHeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const total = featuredWorks.length;
  const safeIndex = total > 0 ? currentIndex % total : 0;
  const timerPaused = isPaused || isHovered || total <= 1;

  useEffect(() => {
    if (timerPaused) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [timerPaused, total, safeIndex]);

  if (total === 0) return null;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      aria-label="대표작 슬라이드"
      className="mx-auto max-w-[1240px] px-6 pt-8 pb-6 lg:pt-11 lg:pb-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Unique Risograph-Zine Framed Carousel with Flanking Arrow Navigation */}
      <div className="relative">
        {/* Left Arrow Button */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="이전 대표작"
            className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#181619] bg-white text-[#181619] shadow-[3px_3px_0_#181619] transition-all duration-150 hover:bg-[#FF5A1F] hover:text-white active:translate-x-[1px] active:translate-y-[calc(-50%+1px)] cursor-pointer sm:-left-5 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {/* Right Arrow Button */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="다음 대표작"
            className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#181619] bg-white text-[#181619] shadow-[3px_3px_0_#181619] transition-all duration-150 hover:bg-[#FF5A1F] hover:text-white active:translate-x-[1px] active:translate-y-[calc(-50%+1px)] cursor-pointer sm:-right-5 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {/* Main Editorial Showcase Window */}
        <div className="overflow-hidden rounded-[26px] border-2 border-[#181619] bg-[#181619] shadow-[8px_8px_0_#FF5A1F]">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
          >
            {featuredWorks.map((work, idx) => {
              const safeIntroUrl = normalizeExternalUrl(work.introPageUrl);
              const safeChatUrl = work.chatUrl ? normalizeExternalUrl(work.chatUrl) : '';
              const isCurrent = idx === safeIndex;
              return (
                <div
                  key={work.id}
                  aria-hidden={!isCurrent}
                  className="relative w-full shrink-0 overflow-hidden"
                >
                  {/* Unique Split Zine Surface: Rich Atmospheric Cover Left + Warm Paper Editorial Right */}
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Visual Stage: Deep Ink + Atmospheric Artwork Halo + Tilted Vertical 2:3 Poster */}
                    <div className="relative flex items-center justify-center overflow-hidden bg-[#181619] px-10 py-10 sm:py-12 lg:col-span-5 lg:border-r-2 lg:border-[#181619]">
                      <img
                        src={work.coverImage}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover opacity-45 blur-2xl"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#181619]/85 via-[#181619]/50 to-[#FF5A1F]/20"
                      />

                      {/* Subtle Orange Geometric Arc */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full border-[18px] border-[#FF5A1F]/25"
                      />

                      {/* Corner Issue Stamp */}
                      <span className="font-catalog absolute left-5 top-5 z-10 text-xs font-medium tracking-wider text-white/75">
                        {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>

                      {/* Cover Poster: 1:1 Square for Square Character Covers, 2:3 Portrait for Vertical Covers */}
                      <button
                        type="button"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={() => onSelectWork(work)}
                        aria-label={`${work.title} 표지 상세 보기`}
                        className={`group relative z-10 shrink-0 cursor-pointer text-left ${
                          work.coverAspect === 'square'
                            ? 'w-[240px] sm:w-[270px] lg:w-[295px]'
                            : 'w-[200px] sm:w-[232px] lg:w-[258px]'
                        }`}
                      >
                        {/* Tactile Offset Orange Backing Card */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border-2 border-[#FF5A1F] bg-[#FF5A1F]/20 transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5"
                        />
                        <div
                          className={`relative w-full overflow-hidden rounded-2xl border-2 border-[#FAF6F0]/80 bg-[#232024] shadow-[0_24px_40px_-14px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out group-hover:-rotate-1 ${
                            work.coverAspect === 'square' ? 'aspect-square' : 'aspect-[2/3]'
                          }`}
                        >
                          <WorkArtwork
                            src={work.coverImage}
                            alt={`${work.title} 표지`}
                            title={work.title}
                            catalogNumber={work.catalogNumber}
                            genre={work.genre}
                            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>
                    </div>

                    {/* Right Literary Paper Column */}
                    <div className="relative flex flex-col justify-between bg-[#FFFDF9] px-7 py-8 sm:px-11 sm:py-10 lg:col-span-7 lg:px-14 lg:py-12">
                      {/* Large Graphic Watermark Numeral */}
                      <span
                        aria-hidden="true"
                        className="font-catalog pointer-events-none absolute right-6 top-3 select-none text-[108px] font-bold leading-none text-[#FF5A1F]/[0.08] hidden sm:block"
                      >
                        {work.catalogNumber}
                      </span>

                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#686159]">
                          <span className="inline-block h-2 w-2 rounded-full bg-[#FF5A1F]" aria-hidden="true" />
                          <span className="font-bold text-[#FF5A1F]">대표작</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-[#181619]">{work.type}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#686159]">{work.genre}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-catalog">{work.year}</span>
                        </div>

                        <h1 className="font-display mt-5 text-[clamp(1.9rem,3.3vw,2.95rem)] font-bold leading-[1.2] tracking-[-0.025em] text-[#181619]">
                          {work.title}
                        </h1>

                        <div className="mt-6 border-l-[3px] border-[#FF5A1F] pl-4">
                          <p className="max-w-[44ch] text-[15px] leading-[1.8] text-[#4A443E] sm:text-base">
                            {work.tagline}
                          </p>
                        </div>

                        {work.keywords.length > 0 && (
                          <p className="mt-5 text-xs font-medium text-[#8C8379]">
                            {work.keywords.join(' · ')}
                          </p>
                        )}
                      </div>

                      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3.5 pt-2">
                        {safeIntroUrl ? (
                          <a
                            href={safeIntroUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isCurrent ? 0 : -1}
                            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-[#181619] bg-[#FF5A1F] px-6 py-2.5 text-sm font-bold text-white shadow-[4px_4px_0_#181619] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#DF440C] hover:shadow-[6px_6px_0_#181619] whitespace-nowrap shrink-0"
                          >
                            <span>소개 페이지 바로가기</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <span
                            aria-disabled="true"
                            title="소개 페이지 준비 중"
                            className="inline-flex min-h-[46px] items-center rounded-xl border-2 border-[#D4CEC6] bg-[#F7F5F2] px-6 py-2.5 text-sm font-bold text-[#948D85] select-none whitespace-nowrap shrink-0"
                          >
                            소개 페이지 바로가기
                          </span>
                        )}

                        {safeChatUrl && (
                          <a
                            href={safeChatUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isCurrent ? 0 : -1}
                            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-[#181619] bg-[#FF5A1F] px-5 py-2.5 text-sm font-bold text-white shadow-[4px_4px_0_#181619] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#DF440C] hover:shadow-[6px_6px_0_#181619] whitespace-nowrap shrink-0"
                          >
                            <span>크랙에서 대화하기</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          tabIndex={isCurrent ? 0 : -1}
                          onClick={() => onSelectWork(work)}
                          className="inline-flex min-h-[46px] items-center rounded-xl border-2 border-[#181619] bg-white px-5 py-2.5 text-sm font-semibold text-[#181619] shadow-[4px_4px_0_#E2D8CC] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#FF5A1F] hover:text-[#FF5A1F] hover:shadow-[5px_5px_0_#FF5A1F] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          작품 상세
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Centered Pagination Dots + Discrete Pause Toggle */}
      {total > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <div
            role="tablist"
            aria-label="대표작 페이지 선택"
            className="flex items-center gap-2.5"
          >
            {featuredWorks.map((work, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={work.id}
                  role="tab"
                  type="button"
                  aria-selected={isCurrent}
                  aria-label={`${idx + 1}번째 대표작: ${work.title}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative h-3 overflow-hidden rounded-full border-[1.5px] transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-10 border-[#181619] bg-[#FFE2D4]'
                      : 'w-3 border-[#181619]/40 bg-white hover:border-[#FF5A1F] hover:bg-[#FFF0E6]'
                  }`}
                >
                  {isCurrent && (
                    <span
                      key={`${work.id}-${timerPaused ? 'paused' : 'running'}`}
                      className={`block h-full w-full rounded-full bg-[#FF5A1F] ${
                        timerPaused ? '' : 'animate-slide-progress'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? '자동 슬라이드 재생' : '자동 슬라이드 일시정지'}
            aria-pressed={isPaused}
            title={isPaused ? '자동 슬라이드 재생' : '자동 슬라이드 일시정지'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#D4C8BA] bg-white text-[#686159] transition-colors hover:border-[#181619] hover:text-[#181619] cursor-pointer"
          >
            {isPaused ? (
              <Play className="ml-0.5 h-3 w-3" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
