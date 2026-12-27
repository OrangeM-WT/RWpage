import { useState } from 'react';
import { Check, Copy, Shuffle } from 'lucide-react';
import {
  WEAPON_CATEGORIES,
  WEAPON_LIST,
  WeaponCategory,
  WeaponItem,
  formatWeaponCopyString,
} from '../data/weaponsData';

type CategoryFilter = 'all' | WeaponCategory;

export function WeaponRecommenderSection() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [current, setCurrent] = useState<WeaponItem>(WEAPON_LIST[0]);
  const [copied, setCopied] = useState(false);

  const pool =
    category === 'all'
      ? WEAPON_LIST
      : WEAPON_LIST.filter((w) => w.category === category);

  const copyText = formatWeaponCopyString(current);

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    setCopied(false);
    const nextPool =
      next === 'all'
        ? WEAPON_LIST
        : WEAPON_LIST.filter((w) => w.category === next);
    if (!nextPool.some((w) => w.id === current.id) && nextPool.length > 0) {
      setCurrent(nextPool[0]);
    }
  };

  const handleRecommend = () => {
    setCopied(false);
    if (pool.length <= 1) {
      if (pool[0]) setCurrent(pool[0]);
      return;
    }
    const candidates = pool.filter((w) => w.id !== current.id);
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    setCurrent(picked);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = copyText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="weapons"
      className="border-b border-white/[0.1] bg-[#0B1226]/74 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#8CB4D2] tabular-nums">04</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F5F4EF] sm:text-4xl">
              무구 랜덤 추천
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="무구 분류 선택"
            className="inline-flex flex-wrap gap-1 rounded-sm border border-white/[0.1] bg-[#060A17]/80 p-1"
          >
            {WEAPON_CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(item.id)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#ECEAE4] text-[#0B0C0F]'
                      : 'text-[#A4A7B0] hover:text-[#ECEAE4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Active Recommended Weapon & Exact Copyable Output */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-sm border border-white/[0.1] bg-[#070C1B]/80 p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-xs text-[#8CB4D2]">{current.categoryLabel}</p>
                  <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#F5F4EF]">
                    {current.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleRecommend}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#ECEAE4] px-5 py-2.5 text-sm font-medium text-[#0B0C0F] transition-colors duration-150 hover:bg-[#D5D2C8] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                  랜덤 추천
                </button>
              </div>

              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="text-xs text-[#8D9099]">외형</dt>
                  <dd className="mt-1 text-[15px] leading-[1.8] text-[#ECEAE4]">
                    {current.appearance}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8D9099]">전투방식</dt>
                  <dd className="mt-1 text-[15px] leading-[1.8] text-[#D7D5CE]">
                    {current.combatStyle}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[#8D9099]">복사될 문자열</span>
                {copied && (
                  <span className="text-xs text-[#9DC1E0]" role="status">
                    클립보드에 복사되었습니다
                  </span>
                )}
              </div>

              <pre className="mt-2.5 whitespace-pre-wrap rounded-sm border border-white/[0.1] bg-[#0B1020] px-4 py-3.5 font-mono text-xs leading-[1.85] text-[#E4E7F0] select-all">
                {copyText}
              </pre>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#9DC1E0]/55 bg-[#9DC1E0]/15 px-5 py-2.5 text-xs font-medium text-[#F5F4EF] transition-colors duration-150 hover:bg-[#9DC1E0]/25 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#9DC1E0]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#9DC1E0]" aria-hidden="true" />
                  )}
                  {copied ? '복사 완료' : '문자열 복사'}
                </button>
              </div>
            </div>
          </div>

          {/* Direct Selection Scrollable Grid */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs text-[#8D9099]">
              <span>무구 목록 ({pool.length}종)</span>
              <span>클릭해 직접 선택</span>
            </div>
            <div className="mt-3 grid max-h-[430px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 lg:grid-cols-2">
              {pool.map((item) => {
                const isSelected = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrent(item);
                      setCopied(false);
                    }}
                    className={`rounded-sm border px-3 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#9DC1E0]/65 bg-[#141E36] text-[#F5F4EF]'
                        : 'border-white/[0.08] bg-[#070C1B]/55 text-[#B8B6AF] hover:border-white/25 hover:text-[#ECEAE4]'
                    }`}
                  >
                    <p className="font-serif text-sm font-semibold truncate">{item.name}</p>
                    <p className="mt-0.5 text-[11px] text-[#8D9099] truncate">
                      {item.categoryLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
