import { useEffect, useMemo, useState } from 'react';
import { Check, Info } from 'lucide-react';
import { ArchiveExplorer } from './components/ArchiveExplorer';
import {
  CharacterDetailModal,
  SelectedCharacterState,
} from './components/CharacterDetailModal';
import { CharactersSection } from './components/CharactersSection';
import { CreatorHubStrip } from './components/CreatorHubStrip';
import { FeaturedHero } from './components/FeaturedHero';
import { HomeUploadedWorks } from './components/HomeUploadedWorks';
import { ImagesSection } from './components/ImagesSection';
import { RoadmapSection } from './components/RoadmapSection';
import { PageId, TopNav } from './components/TopNav';
import { VideosSection } from './components/VideosSection';
import { WorkDetailModal } from './components/WorkDetailModal';
import {
  INITIAL_CREATOR_PROFILE,
  INITIAL_GALLERY_IMAGES,
  INITIAL_ROADMAP,
  INITIAL_VIDEOS,
  INITIAL_WORKS,
} from './data/initialArchive';
import { CharacterSummary, WorkItem, WorkType } from './types/archive';

interface ToastState {
  message: string;
  tone: 'success' | 'error';
}

const VALID_PAGES: PageId[] = [
  'home',
  'works',
  'characters',
  'videos',
  'images',
  'roadmap',
];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [selectedCharacter, setSelectedCharacter] =
    useState<SelectedCharacterState | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const profile = INITIAL_CREATOR_PROFILE;
  const works = INITIAL_WORKS;
  const videos = INITIAL_VIDEOS;
  const galleryImages = INITIAL_GALLERY_IMAGES;
  const roadmap = INITIAL_ROADMAP;

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredWorks = useMemo(() => {
    const storyWorks = works.filter((w) => w.type === WorkType.Story);
    const flaggedStories = storyWorks.filter((w) => w.isFeatured);
    return flaggedStories.length > 0 ? flaggedStories : storyWorks;
  }, [works]);

  const selectedWork = useMemo(() => {
    if (!selectedWorkId) return null;
    return works.find((w) => w.id === selectedWorkId) ?? null;
  }, [works, selectedWorkId]);

  const handleOpenWork = (work: WorkItem) => {
    setSelectedCharacter(null);
    setSelectedWorkId(work.id);
  };

  const handleOpenCharacter = (character: CharacterSummary, work: WorkItem) => {
    setSelectedWorkId(null);
    setSelectedCharacter({ character, work });
  };

  const handleCopyUrl = async (url: string, title: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setToast({
        message: `《${title}》 링크를 복사했습니다.`,
        tone: 'success',
      });
    } catch {
      setToast({
        message: '클립보드 복사에 실패했습니다. 링크를 직접 선택해 복사해주세요.',
        tone: 'error',
      });
    }
  };

  return (
    <div className="editorial-paper flex min-h-screen flex-col text-[#181619]">
      <TopNav
        brandName={profile.archiveName}
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <FeaturedHero
              featuredWorks={featuredWorks}
              onSelectWork={handleOpenWork}
            />

            {/* Asymmetric Editorial Zine Spread: Channel Stack Left + Date-Title Ledger Right */}
            <section className="mx-auto max-w-[1240px] px-6 pt-6 pb-16 lg:pt-8 lg:pb-20">
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <CreatorHubStrip profile={profile} />
                </div>
                <div className="lg:col-span-8">
                  <HomeUploadedWorks
                    works={works}
                    onSelectWork={handleOpenWork}
                    onGoToWorksPage={() => navigateTo('works')}
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'works' && (
          <ArchiveExplorer
            works={works}
            onSelectWork={handleOpenWork}
            onCopyUrl={handleCopyUrl}
          />
        )}

        {currentPage === 'characters' && (
          <CharactersSection
            works={works}
            onSelectCharacter={handleOpenCharacter}
            onSelectWork={handleOpenWork}
          />
        )}

        {currentPage === 'videos' && (
          <VideosSection
            videos={videos}
            youtubeChannelUrl={profile.youtubeUrl}
          />
        )}

        {currentPage === 'images' && (
          <ImagesSection images={galleryImages} />
        )}

        {currentPage === 'roadmap' && (
          <RoadmapSection items={roadmap} />
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t-2 border-[#181619] bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#686159] sm:flex-row">
          <p className="font-display text-sm font-bold text-[#181619]">
            © {new Date().getFullYear()} {profile.archiveName} · {profile.creatorName}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {(
              [
                { id: 'home', label: '홈' },
                { id: 'works', label: '작품' },
                { id: 'characters', label: '캐릭터' },
                { id: 'videos', label: '영상' },
                { id: 'images', label: '이미지' },
                { id: 'roadmap', label: '로드맵' },
              ] as Array<{ id: PageId; label: string }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="transition-colors hover:text-[#FF5A1F] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Read-Only Work Detail Lightbox */}
      <WorkDetailModal
        work={selectedWork}
        onClose={() => setSelectedWorkId(null)}
        onSelectCharacter={handleOpenCharacter}
      />

      {/* Read-Only Character Detail Lightbox */}
      <CharacterDetailModal
        selection={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
        onOpenWork={handleOpenWork}
        onSelectCharacter={handleOpenCharacter}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border-2 px-4 py-3 text-sm shadow-[4px_4px_0_#181619] ${
            toast.tone === 'error'
              ? 'border-[#991B1B] bg-[#FEF2F2] text-[#991B1B]'
              : 'border-[#181619] bg-[#181619] text-white'
          }`}
        >
          {toast.tone === 'error' ? (
            <Info className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
          ) : (
            <Check className="h-4 w-4 shrink-0 text-[#FF5A1F]" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
