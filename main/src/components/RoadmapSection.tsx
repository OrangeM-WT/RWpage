import { RoadmapItem, RoadmapStage } from '../types/archive';

interface RoadmapSectionProps {
  items: RoadmapItem[];
}

const STAGES: RoadmapStage[] = [
  RoadmapStage.Completed,
  RoadmapStage.InProgress,
  RoadmapStage.Planned,
];

export function RoadmapSection({ items }: RoadmapSectionProps) {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6DFD6] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#68625C]">
            제작 일정 ·{' '}
            <span className="font-catalog font-semibold text-[#FF5A1F]">{items.length}</span>
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-bold tracking-[-0.025em] text-[#181619] sm:text-4xl">
            로드맵
          </h1>
        </div>
        <p className="max-w-[50ch] text-sm leading-relaxed text-[#68625C]">
          예정된 신작 소개 페이지와 업데이트 계획을 확인할 수 있습니다.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {STAGES.map((stageName, stageIdx) => {
          const stageItems = items.filter((item) => item.stage === stageName);
          return (
            <div key={stageName} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#E6DFD6] pb-3">
                <div className="flex items-baseline gap-2">
                  <span className="font-catalog text-xs font-semibold text-[#FF5A1F]">
                    0{stageIdx + 1}.
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#181619]">
                    {stageName}
                  </h2>
                </div>
                <span className="font-catalog text-xs text-[#8C837A]">
                  {stageItems.length}건
                </span>
              </div>

              {stageItems.length === 0 ? (
                <p className="py-6 text-xs text-[#8C837A]">
                  이 단계에 예정된 일정이 없습니다.
                </p>
              ) : (
                <div className="space-y-4">
                  {stageItems.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-[#E6DFD6] bg-white p-5 shadow-[0_8px_20px_-18px_rgba(24,22,25,0.25)]"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#68625C]">
                        <span className="font-catalog font-semibold text-[#FF5A1F]">
                          {item.quarter}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.genre}</span>
                      </div>

                      <h3 className="font-display mt-2.5 text-base font-bold leading-snug text-[#181619]">
                        {item.title}
                      </h3>

                      {item.summary && (
                        <p className="mt-2 text-sm leading-relaxed text-[#68625C]">
                          {item.summary}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
