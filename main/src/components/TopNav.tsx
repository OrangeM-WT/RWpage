import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId =
  | 'home'
  | 'works'
  | 'characters'
  | 'videos'
  | 'images'
  | 'roadmap';

interface TopNavProps {
  brandName: string;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: '홈' },
  { id: 'works', label: '작품' },
  { id: 'characters', label: '캐릭터' },
  { id: 'videos', label: '영상' },
  { id: 'images', label: '이미지' },
  { id: 'roadmap', label: '로드맵' },
];

export function TopNav({
  brandName,
  currentPage,
  onNavigate,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-[#FF5A1F] bg-[#181619] text-white shadow-[0_8px_24px_-12px_rgba(24,22,25,0.45)]">
      <div className="mx-auto flex h-17 max-w-[1240px] items-center justify-between gap-8 px-6">
        {/* Brand Title */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group inline-flex items-center gap-2.5 font-display text-[20px] font-bold tracking-[-0.02em] text-white transition-colors hover:text-[#FF7A45] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-white/25 bg-[#FF5A1F] shadow-[2px_2px_0_rgba(255,255,255,0.22)] transition-transform duration-150 group-hover:-rotate-6">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="13.5" r="7" fill="#FFF6EF" />
              <circle cx="12" cy="13.5" r="4.2" fill="#FF5A1F" />
              <path
                d="M12 6.5C12.5 4.2 14.6 3.1 16.8 3.8C16.1 5.7 14.3 6.8 12 6.5Z"
                fill="#181619"
              />
            </svg>
          </span>
          <span>{brandName}</span>
        </button>

        {/* Desktop 6-Page Navigation Links on High-Contrast Dark Bar */}
        <nav
          aria-label="주요 페이지 메뉴"
          className="hidden md:flex items-center gap-2 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-4 py-2 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#FF5A1F] font-bold text-white shadow-[2px_2px_0_#FFFFFF]'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={mobileMenuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] md:hidden cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="모바일 페이지 메뉴"
          className="border-t border-white/15 bg-[#211E22] px-6 py-3.5 md:hidden"
        >
          <div className="grid grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[40px] items-center justify-center rounded-lg text-sm font-medium cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#FF5A1F] font-bold text-white'
                      : 'border border-white/15 bg-white/5 text-white/80 hover:border-[#FF5A1F] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
