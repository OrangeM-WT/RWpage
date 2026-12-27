import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  LayoutGrid,
  List,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  ArchiveSortOption,
  ArchiveViewMode,
  WorkGenre,
  WorkItem,
  WorkType,
} from '../types/archive';
import { formatUrlDomain, normalizeExternalUrl } from '../utils/url';
import { WorkArtwork } from './WorkArtwork';

interface ArchiveExplorerProps {
  works: WorkItem[];
  onSelectWork: (work: WorkItem) => void;
  onCopyUrl: (url: string, title: string) => void;
}

const ALL_TYPES: Array<'ALL' | WorkType> = [
  'ALL',
  WorkType.Story,
  WorkType.Character,
];

const ALL_GENRES: Array<'ALL' | WorkGenre> = [
  'ALL',
  WorkGenre.ModernYouthRomance,
  WorkGenre.ModernFantasy,
  WorkGenre.SF,
  WorkGenre.HorrorComedy,
  WorkGenre.RomanceFantasy,
  WorkGenre.ModernRomance,
  WorkGenre.MysteryThriller,
  WorkGenre.FantasySciFi,
  WorkGenre.SliceOfLife,
];

export function ArchiveExplorer({
  works,
  onSelectWork,
  onCopyUrl,
}: ArchiveExplorerProps) {
  const [selectedType, setSelectedType] = useState<'ALL' | WorkType>('ALL');
  const [selectedGenre, setSelectedGenre] = useState<'ALL' | WorkGenre>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<ArchiveSortOption>(ArchiveSortOption.Featured);
  const [viewMode, setViewMode] = useState<ArchiveViewMode>(ArchiveViewMode.Gallery);
  const [hoveredWorkId, setHoveredWorkId] = useState<string | null>(null);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: works.length };
    for (const work of works) {
      counts[work.type] = (counts[work.type] || 0) + 1;
    }
    return counts;
  }, [works]);

  const visibleGenres = useMemo(() => {
    const present = new Set<string>(works.map((w) => w.genre));
    return ALL_GENRES.filter((g) => g === 'ALL' || present.has(g));
  }, [works]);

  const genreCounts = useMemo(() => {
    const scoped =
      selectedType === 'ALL'
        ? works
        : works.filter((w) => w.type === selectedType);
    const counts: Record<string, number> = { ALL: scoped.length };
    for (const work of scoped) {
      counts[work.genre] = (counts[work.genre] || 0) + 1;
    }
    return counts;
  }, [works, selectedType]);

  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = works.filter((work) => {
      if (selectedType !== 'ALL' && work.type !== selectedType) {
        return false;
      }
      if (selectedGenre !== 'ALL' && work.genre !== selectedGenre) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        work.title,
        work.type,
        work.tagline,
        work.synopsis,
        work.genre,
        ...work.keywords,
        ...work.characters.map((c) => `${c.name} ${c.role}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === ArchiveSortOption.Featured) {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return b.updatedAt.localeCompare(a.updatedAt);
      }
      if (sortBy === ArchiveSortOption.Newest) {
        if (b.year !== a.year) return b.year - a.year;
        return b.updatedAt.localeCompare(a.updatedAt);
      }
      return a.title.localeCompare(b.title, 'ko');
    });
  }, [works, selectedType, selectedGenre, searchQuery, sortBy]);

  const activePreviewWork = useMemo(() => {
    if (filteredWorks.length === 0) return null;
    return filteredWorks.find((w) => w.id === hoveredWorkId) ?? filteredWorks[0];
  }, [filteredWorks, hoveredWorkId]);

  const resetFilters = () => {
    setSelectedType('ALL');
    setSelectedGenre('ALL');
    setSearchQuery('');
    setSortBy(ArchiveSortOption.Featured);
  };

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-14">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[#181619] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#68625C]">
            전체 작품 ·{' '}
            <span className="font-catalog font-semibold text-[#FF5A1F]">{works.length}</span>
            <span className="mx-2 text-[#C8BFB5]" aria-hidden="true">|</span>
            <span>스토리 {typeCounts[WorkType.Story] ?? 0}</span>
            <span aria-hidden="true"> · </span>
            <span>캐릭터 {typeCounts[WorkType.Character] ?? 0}</span>
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-bold tracking-[-0.025em] text-[#181619] sm:text-4xl">
            작품
          </h1>
        </div>
        <p className="max-w-[50ch] text-sm leading-relaxed text-[#68625C]">
          스토리형 작품과 캐릭터형 작품을 구분해 한눈에 둘러볼 수 있습니다.
        </p>
      </div>

      {/* Primary Work Type Switcher: 전체 · 스토리 · 캐릭터 */}
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="작품 타입 필터"
          className="inline-flex flex-wrap items-center gap-2"
        >
          {ALL_TYPES.map((typeOption) => {
            const isActive = selectedType === typeOption;
            const count = typeCounts[typeOption] ?? 0;
            const label = typeOption === 'ALL' ? '전체' : typeOption;
            return (
              <button
                key={typeOption}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedType(typeOption)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-bold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? typeOption === WorkType.Character
                      ? 'border-[#181619] bg-[#FF5A1F] text-white shadow-[3px_3px_0_#181619]'
                      : 'border-[#181619] bg-[#181619] text-white shadow-[3px_3px_0_#FF5A1F]'
                    : 'border-[#E6DFD6] bg-white text-[#4C4742] hover:border-[#181619] hover:text-[#181619]'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`font-catalog text-xs ${
                    isActive
                      ? typeOption === WorkType.Character
                        ? 'text-white/90'
                        : 'text-[#FF7A45]'
                      : 'text-[#9A9086]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-60 sm:flex-none">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9086]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="제목, 인물, 키워드 검색"
              aria-label="작품 검색"
              className="h-10 w-full rounded-xl border border-[#E6DFD6] bg-white pl-9 pr-8 text-sm text-[#181619] placeholder-[#9A9086] transition-colors focus:border-[#FF5A1F] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9A9086] hover:text-[#181619] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as ArchiveSortOption)}
            aria-label="작품 정렬 기준"
            className="h-10 rounded-xl border border-[#E6DFD6] bg-white px-3 text-xs font-medium text-[#181619] transition-colors focus:border-[#FF5A1F] focus:outline-none cursor-pointer"
          >
            <option value={ArchiveSortOption.Featured}>대표작 우선</option>
            <option value={ArchiveSortOption.Newest}>최신순</option>
            <option value={ArchiveSortOption.Title}>가나다순</option>
          </select>

          <div className="inline-flex items-center rounded-xl border border-[#E6DFD6] bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode(ArchiveViewMode.Gallery)}
              aria-label="갤러리 뷰로 보기"
              aria-pressed={viewMode === ArchiveViewMode.Gallery}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === ArchiveViewMode.Gallery
                  ? 'bg-[#181619] text-white'
                  : 'text-[#68625C] hover:text-[#181619]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>포스터</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode(ArchiveViewMode.Index)}
              aria-label="인덱스 목록 뷰로 보기"
              aria-pressed={viewMode === ArchiveViewMode.Index}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === ArchiveViewMode.Index
                  ? 'bg-[#181619] text-white'
                  : 'text-[#68625C] hover:text-[#181619]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>인덱스</span>
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Genre Filter Strip */}
      <div
        role="tablist"
        aria-label="장르별 작품 필터"
        className="mt-4 flex flex-wrap items-center gap-1 rounded-xl border border-[#E6DFD6] bg-[#FAF9F7] p-1"
      >
        {visibleGenres.map((genre) => {
          const isActive = selectedGenre === genre;
          const count = genreCounts[genre] ?? 0;
          const label = genre === 'ALL' ? '전체 장르' : genre;
          return (
            <button
              key={genre}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setSelectedGenre(genre)}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#181619] text-white'
                  : 'text-[#68625C] hover:text-[#181619]'
              }`}
            >
              <span>{label}</span>
              <span
                className={`font-catalog text-[11px] ${
                  isActive ? 'text-[#FF7A45]' : 'text-[#9A9086]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredWorks.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border-2 border-[#181619] bg-white px-6 py-20 text-center">
          <p className="font-display text-lg font-bold text-[#181619]">
            조건에 맞는 작품이 없습니다
          </p>
          <p className="mt-2 text-sm text-[#68625C]">
            다른 검색어를 입력하거나 타입·장르 필터를 초기화해보세요.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex min-h-[40px] items-center rounded-xl bg-[#181619] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF5A1F] cursor-pointer"
          >
            필터 초기화
          </button>
        </div>
      ) : viewMode === ArchiveViewMode.Gallery ? (
        /* 4-Column Vertical 3:4 Poster Shelf */
        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredWorks.map((work) => {
            const isCharacterType = work.type === WorkType.Character;
            const safeIntroUrl = !isCharacterType
              ? normalizeExternalUrl(work.introPageUrl)
              : '';
            const safeChatUrl = work.chatUrl
              ? normalizeExternalUrl(work.chatUrl)
              : '';
            const primaryUrl = safeIntroUrl || safeChatUrl;
            return (
              <article
                key={work.id}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#181619] bg-[#FFFDF9] shadow-[5px_5px_0_#181619] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#FF5A1F]"
              >
                <button
                  type="button"
                  onClick={() => onSelectWork(work)}
                  className="relative aspect-[2/3] w-full overflow-hidden bg-[#F4EFE9] text-left cursor-pointer"
                  aria-label={`${work.title} 상세 보기`}
                >
                  <WorkArtwork
                    src={work.coverImage}
                    alt={`${work.title} 표지`}
                    title={work.title}
                    catalogNumber={work.catalogNumber}
                    genre={work.genre}
                    fit={work.coverAspect === 'square' ? 'framed-square' : 'cover'}
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Crisp Top-Left Editorial Type Stamp */}
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold tracking-tight shadow-xs ${
                      isCharacterType
                        ? 'bg-[#FF5A1F] text-white'
                        : 'bg-[#181619]/90 text-white'
                    }`}
                  >
                    {work.type}
                  </span>
                  {work.isFeatured && (
                    <span
                      title="대표작"
                      aria-label="대표작"
                      className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#181619]/85 text-[#FF5A1F]"
                    >
                      <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-[#68625C]">
                      <span
                        className={`font-bold ${
                          isCharacterType ? 'text-[#FF5A1F]' : 'text-[#181619]'
                        }`}
                      >
                        {work.type}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{work.genre}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-catalog">{work.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectWork(work)}
                      className="mt-2 block text-left cursor-pointer"
                    >
                      <h2 className="font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#181619] transition-colors group-hover:text-[#FF5A1F]">
                        {work.title}
                      </h2>
                    </button>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#68625C]">
                      {work.tagline}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#EDE7DF] pt-3.5">
                    {isCharacterType ? (
                      safeChatUrl ? (
                        <a
                          href={safeChatUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-[#181619] transition-colors hover:text-[#FF5A1F] whitespace-nowrap shrink-0"
                        >
                          <span>크랙에서 대화</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex min-h-[34px] items-center text-xs font-medium text-[#A49B91] whitespace-nowrap shrink-0">
                          링크 준비 중
                        </span>
                      )
                    ) : safeIntroUrl ? (
                      <a
                        href={safeIntroUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1 text-xs font-semibold text-[#181619] transition-colors hover:text-[#FF5A1F] whitespace-nowrap shrink-0"
                      >
                        <span>소개 페이지</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        title="소개 페이지 준비 중"
                        className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-[#A49B91] whitespace-nowrap shrink-0 select-none"
                      >
                        <span>소개 페이지</span>
                      </span>
                    )}

                    <div className="flex items-center gap-0.5">
                      {!isCharacterType && safeChatUrl && (
                        <a
                          href={safeChatUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 items-center gap-0.5 rounded-lg px-2 text-xs font-semibold text-[#181619] transition-colors hover:bg-[#FFF1E8] hover:text-[#FF5A1F] whitespace-nowrap shrink-0"
                        >
                          <span>크랙</span>
                          <ArrowUpRight className="h-3 w-3 text-[#FF5A1F]" aria-hidden="true" />
                        </a>
                      )}
                      {primaryUrl && (
                        <button
                          type="button"
                          onClick={() => onCopyUrl(primaryUrl, work.title)}
                          aria-label={`${work.title} 링크 복사`}
                          title="링크 복사"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#68625C] transition-colors hover:bg-[#FFF1E8] hover:text-[#FF5A1F] cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectWork(work)}
                        className="inline-flex h-8 items-center rounded-lg px-2 text-xs font-medium text-[#68625C] transition-colors hover:bg-[#F4EFE9] hover:text-[#181619] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        상세
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Index Catalog View with Sticky 3:4 Vertical Cover Preview */
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border-2 border-[#181619] bg-white lg:col-span-8">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-[#181619] bg-[#F4EFE9]/75 text-xs font-medium text-[#68625C]">
                    <th className="py-3.5 pl-5 pr-4 font-normal w-28">업로드</th>
                    <th className="py-3.5 pr-4 font-normal w-20">타입</th>
                    <th className="py-3.5 pr-4 font-normal">작품명</th>
                    <th className="hidden py-3.5 pr-4 font-normal sm:table-cell">장르</th>
                    <th className="py-3.5 pr-5 text-right font-normal">연결</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE7DF]">
                  {filteredWorks.map((work) => {
                    const isPreviewed = activePreviewWork?.id === work.id;
                    const isCharacterType = work.type === WorkType.Character;
                    const safeIntroUrl = !isCharacterType
                      ? normalizeExternalUrl(work.introPageUrl)
                      : '';
                    const safeChatUrl = work.chatUrl
                      ? normalizeExternalUrl(work.chatUrl)
                      : '';
                    const targetUrl = safeIntroUrl || safeChatUrl;
                    return (
                      <tr
                        key={work.id}
                        onMouseEnter={() => setHoveredWorkId(work.id)}
                        onFocus={() => setHoveredWorkId(work.id)}
                        className={`transition-colors duration-150 ${
                          isPreviewed ? 'bg-[#FFF9F5]' : 'hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <td className="font-catalog py-4 pl-5 pr-4 text-xs font-medium text-[#8C837A] align-top whitespace-nowrap">
                          {work.updatedAt.replace(/-/g, '.')}
                        </td>
                        <td className="py-4 pr-4 align-top whitespace-nowrap">
                          <span
                            className={`text-xs font-bold ${
                              isCharacterType ? 'text-[#FF5A1F]' : 'text-[#181619]'
                            }`}
                          >
                            {work.type}
                          </span>
                        </td>
                        <td className="py-4 pr-4 align-top">
                          <button
                            type="button"
                            onClick={() => onSelectWork(work)}
                            className="text-left cursor-pointer group/row"
                          >
                            <span className="font-display text-base font-bold text-[#181619] group-hover/row:text-[#FF5A1F] transition-colors">
                              {work.title}
                            </span>
                            <p className="mt-1 line-clamp-1 max-w-[40ch] text-xs text-[#68625C]">
                              {work.tagline}
                            </p>
                          </button>
                        </td>
                        <td className="hidden py-4 pr-4 text-xs text-[#4C4742] align-top whitespace-nowrap sm:table-cell">
                          {work.genre}
                        </td>
                        <td className="py-4 pr-5 text-right align-top whitespace-nowrap">
                          {targetUrl ? (
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#181619] hover:text-[#FF5A1F] transition-colors"
                            >
                              <span>{safeIntroUrl ? '열기' : '크랙'}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-xs font-medium text-[#A49B91]">
                              준비 중
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="hidden lg:block lg:col-span-4">
            {activePreviewWork && (() => {
              const previewIsCharacter = activePreviewWork.type === WorkType.Character;
              const previewIntroUrl = !previewIsCharacter
                ? normalizeExternalUrl(activePreviewWork.introPageUrl)
                : '';
              const previewChatUrl = activePreviewWork.chatUrl
                ? normalizeExternalUrl(activePreviewWork.chatUrl)
                : '';
              const previewDomainUrl = previewIntroUrl || previewChatUrl;

              return (
                <div className="sticky top-24 overflow-hidden rounded-2xl border-2 border-[#181619] bg-white shadow-[5px_5px_0_#181619]">
                  <div className="flex justify-center bg-[#F4EFE9] p-6">
                    <div
                      className={`overflow-hidden rounded-xl border-2 border-[#181619] bg-white shadow-[4px_4px_0_#FF5A1F] ${
                        activePreviewWork.coverAspect === 'square'
                          ? 'aspect-square w-[220px]'
                          : 'aspect-[2/3] w-[200px]'
                      }`}
                    >
                      <WorkArtwork
                        src={activePreviewWork.coverImage}
                        alt={`${activePreviewWork.title} 표지 미리보기`}
                        title={activePreviewWork.title}
                        catalogNumber={activePreviewWork.catalogNumber}
                        genre={activePreviewWork.genre}
                        className="h-full w-full"
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#68625C]">
                      <span
                        className={`font-bold ${
                          previewIsCharacter ? 'text-[#FF5A1F]' : 'text-[#181619]'
                        }`}
                      >
                        {activePreviewWork.type}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activePreviewWork.genre}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-catalog">{activePreviewWork.year}</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold text-[#181619]">
                      {activePreviewWork.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#68625C]">
                      {activePreviewWork.synopsis || activePreviewWork.tagline}
                    </p>
                    {previewDomainUrl && (
                      <p className="font-catalog mt-4 truncate text-xs text-[#9A9086]">
                        {formatUrlDomain(previewDomainUrl)}
                      </p>
                    )}
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EDE7DF] pt-4">
                      {previewIsCharacter ? (
                        previewChatUrl && (
                          <a
                            href={previewChatUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF5A1F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E0460E] whitespace-nowrap"
                          >
                            <span>크랙에서 대화하기</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )
                      ) : (
                        <>
                          {previewIntroUrl ? (
                            <a
                              href={previewIntroUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF5A1F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E0460E] whitespace-nowrap"
                            >
                              <span>소개 페이지 이동</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span
                              aria-disabled="true"
                              title="소개 페이지 준비 중"
                              className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-xl border border-dashed border-[#D8CFC4] bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#9A9086] whitespace-nowrap select-none"
                            >
                              소개 페이지
                            </span>
                          )}
                          {previewChatUrl && (
                            <a
                              href={previewChatUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl bg-[#181619] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF5A1F] whitespace-nowrap"
                            >
                              <span>크랙</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectWork(activePreviewWork)}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#181619] bg-white px-4 py-2 text-xs font-medium text-[#181619] transition-colors hover:bg-[#181619] hover:text-white cursor-pointer whitespace-nowrap"
                      >
                        상세 보기
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </aside>
        </div>
      )}
    </section>
  );
}
