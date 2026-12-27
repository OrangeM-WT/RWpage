import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#world', label: '주요 장소' },
  { href: '#system', label: '무속 체계' },
  { href: '#characters', label: '등장인물' },
  { href: '#memorial', label: '기밀' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.1] bg-[#070C1B]/75 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#ECEAE4] transition-opacity duration-150 hover:opacity-80 whitespace-nowrap shrink-0"
        >
          월하신록
        </a>

        <nav
          aria-label="주요 섹션 이동"
          className="hidden md:flex items-center gap-7 text-sm text-[#A4A7B0]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 transition-colors duration-150 hover:text-[#ECEAE4] hover:underline hover:underline-offset-8 hover:decoration-white/30 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#weapons"
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#ECEAE4] px-4 py-2 text-xs font-medium text-[#0B0C0F] transition-colors duration-150 hover:bg-[#D5D2C8] whitespace-nowrap shrink-0"
          >
            무구 추천
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-[#ECEAE4] transition-colors hover:bg-white/5 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/[0.08] bg-[#0B1020] px-6 py-4 md:hidden">
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm text-[#D0CEC7] transition-colors hover:text-[#ECEAE4]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#weapons"
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full rounded-sm bg-[#ECEAE4] px-4 py-2.5 text-center text-sm font-medium text-[#0B0C0F] transition-colors hover:bg-[#D5D2C8]"
            >
              무구 추천
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
