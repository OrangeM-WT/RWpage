import { useEffect } from 'react';
import { ArrowUpRight, BookOpen, MessageSquare, X } from 'lucide-react';
import { CharacterSummary, WorkItem } from '../types/archive';
import { normalizeExternalUrl } from '../utils/url';
import { WorkArtwork } from './WorkArtwork';

export interface SelectedCharacterState {
  character: CharacterSummary;
  work: WorkItem;
}

interface CharacterDetailModalProps {
  selection: SelectedCharacterState | null;
  onClose: () => void;
  onOpenWork: (work: WorkItem) => void;
  onSelectCharacter: (character: CharacterSummary, work: WorkItem) => void;
}

export function CharacterDetailModal({
  selection,
  onClose,
  onOpenWork,
  onSelectCharacter,
}: CharacterDetailModalProps) {
  useEffect(() => {
    if (!selection) return;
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
  }, [selection, onClose]);

  if (!selection) return null;

  const { character, work } = selection;
  const safeChatUrl = work.chatUrl ? normalizeExternalUrl(work.chatUrl) : '';
  const companionCharacters = work.characters.filter(
    (c) => c.name !== character.name,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181619]/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="character-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-[960px] overflow-y-auto rounded-2xl border-2 border-[#181619] bg-[#FFFDF9] shadow-[8px_8px_0_#FF5A1F]">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#181619] bg-[#F3ECE2]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2.5 text-xs text-[#68625C] min-w-0">
            <span className="font-semibold text-[#FF5A1F] shrink-0">캐릭터</span>
            <span aria-hidden="true">·</span>
            <span className="truncate font-medium text-[#181619]">
              《{work.title}》
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline font-semibold text-[#181619] shrink-0">
              {work.type}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline shrink-0">{work.genre}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="캐릭터 상세 창 닫기"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-transparent text-[#68625C] transition-colors hover:border-[#181619] hover:bg-white hover:text-[#181619] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Split Content Matching WorkDetailModal (No Intro Page Button for Character Chats) */}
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
                alt={`${character.name} 아트워크`}
                title={work.title}
                catalogNumber={work.catalogNumber}
                genre={work.genre}
                className="h-full w-full"
              />
            </div>

            <div className="mt-6 space-y-2.5">
              {safeChatUrl && (
                <a
                  href={safeChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-between rounded-xl border-2 border-[#181619] bg-[#FF5A1F] px-4 py-2.5 text-sm font-bold text-white shadow-[4px_4px_0_#181619] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#DF440C]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-white" aria-hidden="true" />
                    크랙에서 대화하기
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onOpenWork(work)}
                className="flex min-h-[42px] w-full items-center justify-between rounded-xl border border-[#D8CEC2] bg-white px-4 py-2 text-xs font-semibold text-[#4C4742] transition-colors hover:border-[#181619] hover:text-[#181619] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <BookOpen className="h-3.5 w-3.5 text-[#FF5A1F] shrink-0" aria-hidden="true" />
                  <span className="truncate">《{work.title}》 작품 상세</span>
                </span>
                <span className="shrink-0 text-[#8C837A]">보기</span>
              </button>
            </div>
          </div>

          <div className="p-6 lg:col-span-7 lg:p-8">
            <div className="space-y-6">
              <div>
                <h2
                  id="character-detail-title"
                  className="font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-[#181619] sm:text-3xl"
                >
                  {character.name}
                </h2>
                <div
                  aria-hidden="true"
                  className="mt-4 h-[2px] w-10 rounded-full bg-[#FF5A1F]"
                />
                <p className="mt-4 text-[15px] leading-relaxed text-[#4C4742]">
                  {character.role}
                </p>
              </div>

              {character.quote && (
                <blockquote className="rounded-xl border-l-[3px] border-[#FF5A1F] bg-[#FFF5EE] px-5 py-4 font-display text-[15px] leading-relaxed text-[#181619]">
                  {character.quote}
                </blockquote>
              )}

              {character.traits && character.traits.length > 0 && (
                <div className="border-t border-[#EDE7DF] pt-5">
                  <p className="text-xs font-medium text-[#8C837A]">인물 키워드</p>
                  <p className="mt-2 text-sm text-[#181619]">
                    {character.traits.join(' · ')}
                  </p>
                </div>
              )}

              {character.profile && (
                <div className="border-t border-[#EDE7DF] pt-5">
                  <p className="text-xs font-medium text-[#8C837A]">인물 소개</p>
                  <p className="mt-2.5 whitespace-pre-line text-sm leading-[1.85] text-[#4C4742]">
                    {character.profile}
                  </p>
                </div>
              )}

              {work.synopsis && (
                <div className="border-t border-[#EDE7DF] pt-5">
                  <p className="text-xs font-medium text-[#8C837A]">
                    등장 작품 · 《{work.title}》
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.8] text-[#68625C]">
                    {work.synopsis}
                  </p>
                </div>
              )}

              {companionCharacters.length > 0 && (
                <div className="border-t border-[#EDE7DF] pt-5">
                  <p className="text-xs font-medium text-[#8C837A]">
                    같은 작품의 다른 인물
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {companionCharacters.map((other) => (
                      <button
                        key={other.name}
                        type="button"
                        onClick={() => onSelectCharacter(other, work)}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#181619] bg-white px-3.5 py-2 text-xs font-semibold text-[#181619] transition-colors hover:border-[#FF5A1F] hover:bg-[#FFF0E6] hover:text-[#FF5A1F] cursor-pointer"
                      >
                        <span>{other.name}</span>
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
