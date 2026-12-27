import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WorkItem, WorkType } from '../types/archive';
import { normalizeExternalUrl } from '../utils/url';

interface HomeUploadedWorksProps {
  works: WorkItem[];
  onSelectWork: (work: WorkItem) => void;
  onGoToWorksPage: () => void;
}

const TYPE_TABS: Array<'ALL' | WorkType> = [
  'ALL',
  WorkType.Story,
  WorkType.Character,
];

function formatUploadDate(dateStr: string): string {
  return dateStr.replace(/-/g, '.');
}

export function HomeUploadedWorks({
  works,
  onSelectWork,
  onGoToWorksPage,
}: HomeUploadedWorksProps) {
  const [selectedType, setSelectedType] = useState<'ALL' | WorkType>('ALL');

  const sortedWorks = useMemo(() => {
    const filtered =
      selectedType === 'ALL'
        ? works
        : works.filter((w) => w.type === selectedType);
    return [...filtered].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [works, selectedType]);

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#181619] bg-[#FFFDF9] shadow-[6px_6px_0_#181619]">
      {/* Ledger Header Bar with Story / Character Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#181619] bg-[#F3ECE2] px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF5A1F]"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#181619] sm:text-xl">
              지금까지 업로드한 작품
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="업로드 작품 타입 필터"
            className="inline-flex items-center gap-1 rounded-lg border border-[#181619]/20 bg-white/85 p-0.5"
          >
            {TYPE_TABS.map((tab) => {
              const isActive = selectedType === tab;
              const label = tab === 'ALL' ? '전체' : tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedType(tab)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? tab === WorkType.Character
                        ? 'bg-[#FF5A1F] text-white'
                        : 'bg-[#181619] text-white'
                      : 'text-[#686159] hover:text-[#181619]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToWorksPage}
          className="inline-flex min-h-[34px] items-center gap-1 text-xs font-bold text-[#181619] transition-colors hover:text-[#FF5A1F] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>전체 작품</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
        </button>
      </div>

      {/* Pure Date + Title Index List (No Photos) */}
      <ul className="divide-y divide-dashed divide-[#D9CFC2]">
        {sortedWorks.map((work) => {
          const safeIntroUrl =
            work.type === WorkType.Story
              ? normalizeExternalUrl(work.introPageUrl)
              : '';
          const safeChatUrl = work.chatUrl
            ? normalizeExternalUrl(work.chatUrl)
            : '';
          const targetUrl = safeIntroUrl || safeChatUrl;

          return (
            <li
              key={work.id}
              className="group relative flex items-center justify-between gap-4 px-6 py-4 transition-colors duration-150 hover:bg-[#FFF0E6]/75"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-[#FF5A1F] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              />

              <button
                type="button"
                onClick={() => onSelectWork(work)}
                className="flex min-w-0 flex-1 flex-col items-start gap-1 text-left cursor-pointer sm:flex-row sm:items-baseline sm:gap-7"
              >
                <time
                  dateTime={work.updatedAt}
                  className="font-catalog shrink-0 text-xs font-medium text-[#7D746A] transition-colors group-hover:text-[#FF5A1F] sm:w-24 sm:text-[13px]"
                >
                  {formatUploadDate(work.updatedAt)}
                </time>
                <span className="font-display truncate text-base font-bold tracking-[-0.015em] text-[#181619] transition-colors group-hover:text-[#FF5A1F] sm:text-[18px]">
                  {work.title}
                </span>
              </button>

              {targetUrl && (
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    safeIntroUrl
                      ? `${work.title} 소개 페이지 열기`
                      : `${work.title} 크랙에서 대화하기`
                  }
                  title={safeIntroUrl ? '소개 페이지 바로가기' : '크랙에서 대화하기'}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-[#8C8379] transition-all duration-150 hover:border-[#181619] hover:bg-[#FF5A1F] hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
