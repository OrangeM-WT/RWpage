import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CharacterSummary, WorkItem, WorkType } from '../types/archive';
import { normalizeExternalUrl } from '../utils/url';
import { WorkArtwork } from './WorkArtwork';

interface CharactersSectionProps {
  works: WorkItem[];
  onSelectCharacter: (character: CharacterSummary, work: WorkItem) => void;
  onSelectWork: (work: WorkItem) => void;
}

interface CharacterEntry {
  key: string;
  character: CharacterSummary;
  work: WorkItem;
}

export function CharactersSection({
  works,
  onSelectCharacter,
  onSelectWork,
}: CharactersSectionProps) {
  const [selectedWorkFilter, setSelectedWorkFilter] = useState<string>('ALL');

  const worksWithCharacters = useMemo(
    () =>
      works.filter(
        (w) => w.type === WorkType.Character || w.characters.length > 0,
      ),
    [works],
  );

  const characterEntries = useMemo<CharacterEntry[]>(() => {
    const entries: CharacterEntry[] = [];
    for (const work of worksWithCharacters) {
      if (selectedWorkFilter !== 'ALL' && work.id !== selectedWorkFilter) {
        continue;
      }
      if (work.characters.length > 0) {
        work.characters.forEach((character, idx) => {
          entries.push({
            key: `${work.id}-${character.name}-${idx}`,
            character,
            work,
          });
        });
      } else if (work.type === WorkType.Character) {
        entries.push({
          key: `${work.id}-primary`,
          character: {
            name: work.title,
            role: work.tagline,
            traits: work.keywords,
            profile: work.synopsis,
          },
          work,
        });
      }
    }
    return entries;
  }, [worksWithCharacters, selectedWorkFilter]);

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[#181619] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#68625C]">
            캐릭터 작품 · 등장인물 ·{' '}
            <span className="font-catalog font-semibold text-[#FF5A1F]">
              {characterEntries.length}
            </span>
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-bold tracking-[-0.025em] text-[#181619] sm:text-4xl">
            캐릭터
          </h1>
        </div>
        <p className="max-w-[50ch] text-sm leading-relaxed text-[#68625C]">
          캐릭터 카드를 클릭하면 상세 소개와 크랙 바로가기 정보를 볼 수 있습니다.
        </p>
      </div>

      {worksWithCharacters.length > 1 && (
        <div className="mt-7 flex flex-wrap items-center gap-1 rounded-xl border border-[#E6DFD6] bg-white p-1">
          <button
            type="button"
            onClick={() => setSelectedWorkFilter('ALL')}
            className={`inline-flex min-h-[36px] items-center rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedWorkFilter === 'ALL'
                ? 'bg-[#181619] text-white'
                : 'text-[#68625C] hover:text-[#181619]'
            }`}
          >
            전체
          </button>
          {worksWithCharacters.map((work) => {
            const active = selectedWorkFilter === work.id;
            return (
              <button
                key={work.id}
                type="button"
                onClick={() => setSelectedWorkFilter(work.id)}
                className={`inline-flex min-h-[36px] items-center rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#181619] text-white'
                    : 'text-[#68625C] hover:text-[#181619]'
                }`}
              >
                {work.title}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {characterEntries.map((entry) => {
          const safeChatUrl = entry.work.chatUrl
            ? normalizeExternalUrl(entry.work.chatUrl)
            : '';

          return (
            <article
              key={entry.key}
              className="group flex flex-col justify-between rounded-2xl border-2 border-[#181619] bg-[#FFFDF9] p-5 shadow-[5px_5px_0_#181619] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#FF5A1F]"
            >
              <button
                type="button"
                onClick={() => onSelectCharacter(entry.character, entry.work)}
                className="flex w-full items-start gap-4 text-left cursor-pointer"
                aria-label={`${entry.character.name} 상세 보기`}
              >
                <div
                  className={`shrink-0 overflow-hidden rounded-xl border border-[#181619] bg-[#F4EFE9] ${
                    entry.work.coverAspect === 'square'
                      ? 'aspect-square w-22 sm:w-24'
                      : 'aspect-[3/4] w-20 sm:w-22'
                  }`}
                >
                  <WorkArtwork
                    src={entry.work.coverImage}
                    alt={`${entry.character.name} 아트워크`}
                    title={entry.work.title}
                    catalogNumber={entry.work.catalogNumber}
                    genre={entry.work.genre}
                    className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#68625C]">
                    <span className="font-catalog font-semibold text-[#FF5A1F]">
                      {entry.work.updatedAt.replace(/-/g, '.')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{entry.work.genre}</span>
                  </div>
                  <h2 className="font-display mt-1.5 text-lg font-bold text-[#181619] transition-colors group-hover:text-[#FF5A1F]">
                    {entry.character.name}
                  </h2>
                  <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[#68625C]">
                    {entry.character.role || '주요 등장인물'}
                  </p>
                </div>
              </button>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EDE7DF] pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => onSelectWork(entry.work)}
                  className="truncate font-medium text-[#4C4742] transition-colors hover:text-[#FF5A1F] cursor-pointer"
                >
                  《{entry.work.title}》
                </button>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectCharacter(entry.character, entry.work)}
                    className="font-medium text-[#68625C] transition-colors hover:text-[#181619] cursor-pointer"
                  >
                    상세
                  </button>
                  {safeChatUrl && (
                    <a
                      href={safeChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#181619] transition-colors hover:text-[#FF5A1F] whitespace-nowrap"
                    >
                      <span>크랙</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
