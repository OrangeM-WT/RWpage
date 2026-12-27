import { useState } from 'react';
import { CHARACTERS, CharacterProfile } from '../data/worldData';
import { ResilientImage } from './ResilientImage';

type SeriesTab = 'part1' | 'part2' | 'part3';

const PART_TABS: { id: SeriesTab; label: string }[] = [
  { id: 'part1', label: '1부' },
  { id: 'part2', label: '2부' },
  { id: 'part3', label: '3부' },
];

export function CharacterSection() {
  const [activePart, setActivePart] = useState<SeriesTab>('part1');
  const [selectedId, setSelectedId] = useState<CharacterProfile['id']>('siheon');

  const active = CHARACTERS.find((c) => c.id === selectedId) ?? CHARACTERS[0];

  return (
    <section
      id="characters"
      className="border-b border-white/[0.1] bg-[#070C1B]/70 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#8CB4D2] tabular-nums">03</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F5F4EF] sm:text-4xl">
              주요 등장인물
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="부별 등장인물 선택"
            className="inline-flex gap-1 rounded-sm border border-white/[0.1] bg-[#060A17]/80 p-1"
          >
            {PART_TABS.map((tab) => {
              const isSelected = activePart === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePart(tab.id)}
                  className={`rounded-sm px-5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#ECEAE4] text-[#0B0C0F]'
                      : 'text-[#A4A7B0] hover:text-[#ECEAE4]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {activePart === 'part1' ? (
          <>
            <div
              role="tablist"
              aria-label="1부 등장인물 선택"
              className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
            >
              {CHARACTERS.map((char) => {
                const isSelected = char.id === active.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(char.id)}
                    className={`group text-left transition-all duration-150 focus-visible:outline-2 cursor-pointer ${
                      isSelected ? 'opacity-100' : 'opacity-70 hover:opacity-95'
                    }`}
                  >
                    <div
                      className={`overflow-hidden rounded-sm border bg-[#101524] transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#ECEAE4]/65'
                          : 'border-white/[0.1] group-hover:border-white/25'
                      }`}
                    >
                      <div className="aspect-[2/3] w-full overflow-hidden">
                        <ResilientImage
                          src={char.image}
                          alt={char.imageAlt}
                          fallbackTitle={char.name}
                          fallbackSubtitle={char.role}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                    <div className="mt-3">
                      <span className="font-serif text-lg font-semibold text-[#F5F4EF]">
                        {char.name}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#A4A7B0]">{char.affiliation}</p>
                    <div
                      className={`mt-2 h-px w-full transition-colors duration-150 ${
                        isSelected ? 'bg-[#8CB4D2]' : 'bg-transparent'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-sm border border-white/[0.1] bg-[#101524]">
                  <div className="aspect-[2/3] w-full">
                    <ResilientImage
                      src={active.image}
                      alt={active.imageAlt}
                      fallbackTitle={active.name}
                      fallbackSubtitle={active.role}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="border-b border-white/[0.08] pb-6">
                  <p className="text-xs text-[#8CB4D2]">{active.role}</p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#F5F4EF]">
                    {active.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#A4A7B0]">{active.metaLine}</p>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#8D9099]">성별 · 연령</dt>
                    <dd className="mt-1 text-sm text-[#ECEAE4] tabular-nums">
                      {active.specs.gender} · {active.specs.age}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8D9099]">구분 · 소속</dt>
                    <dd className="mt-1 text-sm text-[#ECEAE4]">{active.specs.species}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8D9099]">외형</dt>
                    <dd className="mt-1 text-sm text-[#ECEAE4]">{active.specs.physique}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8D9099]">성격 지표</dt>
                    <dd className="mt-1 font-mono text-xs text-[#ECEAE4] tabular-nums">
                      {active.specs.temperament}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8D9099]">주신 · 위상</dt>
                    <dd className="mt-1 text-sm text-[#ECEAE4]">{active.specs.deityOrStatus}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8D9099]">주력 무구 · 권능</dt>
                    <dd className="mt-1 text-sm text-[#8CB4D2]">{active.specs.weapon}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </>
        ) : (
          <div className="mt-12 flex min-h-[320px] flex-col items-center justify-center rounded-sm border border-white/[0.08] bg-[#0B1122]/65 px-6 py-16 text-center">
            <p className="font-mono text-xs tracking-widest text-[#8CB4D2]">
              {activePart === 'part2' ? '2부' : '3부'}
            </p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F5F4EF]">준비중</h3>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#A4A7B0]">
              {activePart === 'part2'
                ? '2부 등장인물 정보는 현재 준비중입니다.'
                : '3부 등장인물 정보는 현재 준비중입니다.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
