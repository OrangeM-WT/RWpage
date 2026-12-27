import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  GHOST_STAGES,
  HEREDITARY_CLANS,
  RITUAL_COMBAT_PILLARS,
  SHAMAN_SYSTEM,
  SPIRITUAL_ENTITIES,
  WEAPON_TABLE,
} from '../data/worldData';

type SystemTab = 'shaman' | 'entities' | 'combat';

const TABS: { id: SystemTab; label: string }[] = [
  { id: 'shaman', label: '무당 체계' },
  { id: 'entities', label: '영적 존재 분류' },
  { id: 'combat', label: '의식 · 무구 · 전투' },
];

export function SystemSection() {
  const [tab, setTab] = useState<SystemTab>('shaman');

  return (
    <section
      id="system"
      className="border-b border-white/[0.1] bg-[#0B1226]/74 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#8CB4D2] tabular-nums">
              02 · 영적 질서와 법칙
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F5F4EF] sm:text-4xl">
              무속 체계, 영적 존재, 의식과 전투
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="무속 체계 카테고리"
            className="inline-flex flex-wrap gap-1 rounded-sm border border-white/[0.08] bg-[#060A17]/80 p-1"
          >
            {TABS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`rounded-sm px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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

        {tab === 'shaman' && (
          <div className="mt-12 space-y-14">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {SHAMAN_SYSTEM.map((item) => (
                <article key={item.title} className="border-t border-white/[0.12] pt-6">
                  <p className="text-xs text-[#8CB4D2]">{item.meta}</p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#F5F4EF]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-[#B8B6AF]">{item.body}</p>
                </article>
              ))}
            </div>

            <div className="border-t border-white/[0.08] pt-10">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="font-serif text-xl font-semibold text-[#F5F4EF]">
                  세습무 네 가문
                </h3>
                <p className="text-xs text-[#8D9099]">
                  상위 신령과 계약을 이어가는 네 세습무 가문은 모두 성수청에 소속되어 있습니다
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {HEREDITARY_CLANS.map((item) => (
                  <div
                    key={item.clan}
                    className="rounded-sm border border-white/[0.08] bg-[#070C1B]/75 px-5 py-4"
                  >
                    <dt className="font-serif text-base font-semibold text-[#F5F4EF]">
                      {item.clan}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#8CB4D2]">{item.deity}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {tab === 'entities' && (
          <div className="mt-10 space-y-14">
            <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
              {SPIRITUAL_ENTITIES.map((entity) => (
                <article
                  key={entity.name}
                  className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="lg:col-span-3">
                    <p className="text-xs text-[#8CB4D2]">{entity.category}</p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#F5F4EF]">
                      {entity.name}
                    </h3>
                  </div>

                  <div className="lg:col-span-9 space-y-3">
                    <ul className="space-y-2 text-[15px] leading-[1.8] text-[#D7D5CE]">
                      {entity.points.map((point) => (
                        <li key={point} className="max-w-3xl">
                          {point}
                        </li>
                      ))}
                    </ul>
                    {entity.highlight && (
                      <dl className="flex flex-col gap-1 border-t border-white/[0.06] pt-3 text-sm sm:flex-row sm:items-baseline sm:gap-4">
                        <dt className="text-xs text-[#8D9099] shrink-0">
                          {entity.highlight.label}
                        </dt>
                        <dd className="text-[#ECEAE4]">{entity.highlight.value}</dd>
                      </dl>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#F5F4EF]">
                    귀신의 단계
                  </h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#8CB4D2]">
                    <span>원혼</span>
                    <ArrowRight className="h-3 w-3 text-white/35" aria-hidden="true" />
                    <span>원귀</span>
                    <ArrowRight className="h-3 w-3 text-white/35" aria-hidden="true" />
                    <span>악귀</span>
                    <ArrowRight className="h-3 w-3 text-white/35" aria-hidden="true" />
                    <span>재앙급 (위험도 지정)</span>
                  </p>
                </div>
                <p className="text-xs text-[#8D9099]">
                  원한이 깊어질수록 성질이 격해지며, 재앙급은 종족이 아닌 최고 위험도 지정입니다
                </p>
              </div>

              <ol className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {GHOST_STAGES.map((stage) => (
                  <li
                    key={stage.step}
                    className="rounded-sm border border-white/[0.08] bg-[#070C1B]/75 p-5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-[#8CB4D2] tabular-nums">
                        {stage.step}
                      </span>
                      <span className="text-xs text-[#8D9099]">{stage.sublabel}</span>
                    </div>
                    <h4 className="mt-2 font-serif text-lg font-semibold text-[#F5F4EF]">
                      {stage.name}
                    </h4>
                    <p className="mt-2.5 text-sm leading-[1.75] text-[#B8B6AF]">
                      {stage.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {tab === 'combat' && (
          <div className="mt-12 space-y-14">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {RITUAL_COMBAT_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-sm border border-white/[0.08] bg-[#070C1B]/75 p-6"
                >
                  <h3 className="font-serif text-lg font-semibold text-[#F5F4EF]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#B8B6AF]">{item.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <div className="flex flex-col justify-between gap-2 pb-4 sm:flex-row sm:items-baseline">
                <h3 className="font-serif text-xl font-semibold text-[#F5F4EF]">
                  주신별 상징 무구 및 권능 매개
                </h3>
                <p className="text-xs text-[#8D9099]">
                  동일한 주신을 모셔도 무당의 성향과 숙련도에 따라 전투 방식이 달라집니다
                </p>
              </div>

              <div className="overflow-x-auto border-t border-b border-white/[0.08]">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-xs text-[#8D9099]">
                      <th className="py-3.5 pr-6 font-normal">주신 / 구분</th>
                      <th className="py-3.5 pr-6 font-normal">상징 무구</th>
                      <th className="py-3.5 font-normal">특징 및 운용</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {WEAPON_TABLE.map((row) => (
                      <tr key={row.deity} className="align-top">
                        <td className="py-4 pr-6 font-medium text-[#ECEAE4] whitespace-nowrap">
                          {row.deity}
                        </td>
                        <td className="py-4 pr-6 font-serif text-[#8CB4D2] whitespace-nowrap">
                          {row.weapon}
                        </td>
                        <td className="py-4 leading-relaxed text-[#B8B6AF]">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
