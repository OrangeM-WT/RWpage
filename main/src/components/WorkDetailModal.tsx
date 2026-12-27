import { useEffect } from 'react';
import { ArrowUpRight, ChevronRight, MessageSquare, X } from 'lucide-react';
import { CharacterSummary, WorkItem, WorkType } from '../types/archive';
import { normalizeExternalUrl } from '../utils/url';
import { WorkArtwork } from './WorkArtwork';

interface WorkDetailModalProps {
  work: WorkItem | null;
  onClose: () => void;
  onSelectCharacter?: (character: CharacterSummary, work: WorkItem) => void;
}

export function WorkDetailModal({
  work,
  onClose,
  onSelectCharacter,
}: WorkDetailModalProps) {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  const isStory = work.type === WorkType.Story;
  const safeIntroUrl = normalizeExternalUrl(work.introPageUrl);
  const safeChatUrl = work.chatUrl ? normalizeExternalUrl(work.chatUrl) : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181619]/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-[960px] overflow-y-auto rounded-2xl border-2 border-[#181619] bg-[#FFFDF9] shadow-[8px_8px_0_#FF5A1F]">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#181619] bg-[#F3ECE2]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2.5 text-xs text-[#68625C]">
            <span className="font-catalog font-semibold text-[#FF5A1F]">
              {work.catalogNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#181619]">{work.type}</span>
            <span aria-hidden="true">·</span>
            <span>{work.genre}</span>
            <span aria-hidden="true">·</span>
            <span className="font-catalog">{work.updatedAt.replace(/-/g, '.')}</span>
            <span aria-hidden="true">·</span>
            <span>{work.status}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="상세 창 닫기"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#68625C] transition-colors hover:border-[#181619] hover:bg-white hover:text-[#181619] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b-2 border-[#181619] bg-[#F3ECE2]/65 p-6 lg:col-span-5 lg:border-b-0 lg:border-r-2 lg:p-8">
            <div
              className={`mx-auto w-full overflow-hidden rounded-xl border-2 border-[#181619] bg-white shadow-[5px_5px_0_#FF5A1F] lg:max-w-none ${
                work.coverAspect === 'square'
                  ? 'aspect-square max-w-[280px]'
                  : 'aspect-[2/3] max-w-[250px]'
              }`}
            >
              <WorkArtwork
                src={work.coverImage}
                alt={`${work.title} 표지`}
                title={work.title}
                catalogNumber={work.catalogNumber}
                genre={work.genre}
                className="h-full w-full"
              />
            </div>

            <div className="mt-6 space-y-2.5">
              {/* Intro page slot ONLY for Story works (unlinked when not yet created) */}
              {isStory &&
                (safeIntroUrl ? (
                  <a
                    href={safeIntroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-between rounded-xl border-2 border-[#181619] bg-[#FF5A1F] px-4 py-2.5 text-sm font-bold text-white shadow-[4px_4px_0_#181619] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#DF440C]"
                  >
                    <span>소개 페이지 열기</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <div
                    aria-disabled="true"
                    title="소개 페이지 준비 중"
                    className="flex min-h-[44px] w-full items-center justify-between rounded-xl border-2 border-[#D4CEC6] bg-[#FAF9F7] px-4 py-2.5 text-sm font-bold text-[#948D85] select-none"
                  >
                    <span>소개 페이지 열기</span>
                  </div>
                ))}

              {safeChatUrl && (
                <a
                  href={safeChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl border-2 border-[#181619] px-4 py-2.5 text-sm font-bold transition-all duration-150 ${
                    !isStory || !safeIntroUrl
                      ? 'bg-[#FF5A1F] text-white shadow-[4px_4px_0_#181619] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#DF440C]'
                      : 'bg-white text-[#181619] hover:border-[#FF5A1F] hover:text-[#FF5A1F]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageSquare
                      className={`h-4 w-4 ${
                        !isStory || !safeIntroUrl ? 'text-white' : 'text-[#FF5A1F]'
                      }`}
                      aria-hidden="true"
                    />
                    크랙에서 대화하기
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="p-6 lg:col-span-7 lg:p-8">
            <div className="space-y-6">
              <div>
                <h2
                  id="work-detail-title"
                  className="font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-[#181619] sm:text-3xl"
                >
                  {work.title}
                </h2>
                <div
                  aria-hidden="true"
                  className="mt-4 h-[2px] w-10 rounded-full bg-[#FF5A1F]"
                />
                <p className="mt-4 text-[15px] leading-relaxed text-[#4C4742]">
                  {work.tagline}
                </p>
              </div>

              {work.keywords.length > 0 && (
                <div className="border-t border-[#EDE7DF] pt-5">
                  <p className="text-xs font-medium text-[#8C837A]">키워드</p>
                  <p className="mt-2 text-sm text-[#181619]">
                    {work.keywords.join(' · ')}
                  </p>
                </div>
              )}

              {work.synopsis && (
                <div className="border-t border-[#EDE7DF] pt-5">
                  <p className="text-xs font-medium text-[#8C837A]">세계관 및 소개</p>
                  <p className="mt-2.5 whitespace-pre-line text-sm leading-[1.85] text-[#4C4742]">
                    {work.synopsis}
                  </p>
                </div>
              )}

              {work.characters.length > 0 && (
                <div className="border-t border-[#EDE7DF] pt-5">
                  <p className="text-xs font-medium text-[#8C837A]">주요 등장인물</p>
                  <div className="mt-3 divide-y divide-[#EDE7DF]">
                    {work.characters.map((character, idx) => (
                      <button
                        key={`${character.name}-${idx}`}
                        type="button"
                        onClick={() => onSelectCharacter?.(character, work)}
                        className="group flex w-full items-center justify-between gap-3 py-3 text-left transition-colors first:pt-1 last:pb-1 hover:text-[#FF5A1F] cursor-pointer"
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4 min-w-0">
                          <span className="font-display text-sm font-bold text-[#181619] transition-colors group-hover:text-[#FF5A1F] sm:w-40 shrink-0">
                            {character.name}
                          </span>
                          <span className="text-sm text-[#68625C] truncate">
                            {character.role}
                          </span>
                        </div>
                        <ChevronRight
                          className="h-4 w-4 shrink-0 text-[#9A9086] transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF5A1F]"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
