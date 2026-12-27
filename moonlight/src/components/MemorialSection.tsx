import { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { MEMORIAL_RECORDS } from '../data/worldData';

export function MemorialSection() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <section
      id="memorial"
      className="border-b border-white/[0.1] bg-[#070C1B]/72 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {!unlocked ? (
          <div className="flex flex-col items-center justify-center rounded-sm border border-white/[0.1] bg-[#0A1021]/75 px-6 py-16 text-center">
            <Lock className="h-5 w-5 text-[#C5A47E]" aria-hidden="true" />
            <p className="mt-4 font-mono text-xs tracking-wider text-[#C5A47E]">기밀 문서</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F5F4EF] sm:text-3xl">
              열람이 제한된 기록입니다
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A4A7B0]">
              지나간 인연과 과거 사건에 관한 기록이 포함되어 있습니다. 열람하려면 아래 기밀 버튼을
              눌러 주세요.
            </p>
            <button
              type="button"
              onClick={() => setUnlocked(true)}
              className="mt-7 inline-flex items-center gap-2 rounded-sm border border-[#C5A47E]/60 bg-[#C5A47E]/15 px-6 py-2.5 text-sm font-medium text-[#F5F4EF] transition-colors duration-150 hover:bg-[#C5A47E]/25 whitespace-nowrap cursor-pointer"
            >
              <Unlock className="h-4 w-4 text-[#C5A47E]" aria-hidden="true" />
              기밀
            </button>
          </div>
        ) : (
          <div>
            <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#C5A47E] tabular-nums">
                  05 · 지나간 인연의 기록
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F5F4EF] sm:text-4xl">
                  남겨진 마음과 사라지지 않은 이름
                </h2>
              </div>

              <div className="flex flex-col items-start gap-4 lg:items-end">
                <p className="max-w-md text-sm leading-relaxed text-[#A4A7B0] lg:text-right">
                  청령관 시절부터 백시헌과 함께했던 두 강신무의 기록입니다. 세상을 떠난 뒤에도 두
                  사람이 남긴 흔적은 현재의 선택과 책임 속에 깊게 남아 있습니다.
                </p>
                <button
                  type="button"
                  onClick={() => setUnlocked(false)}
                  className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs text-[#D7D5CE] transition-colors hover:bg-white/5 whitespace-nowrap cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  기밀 닫기
                </button>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
              {MEMORIAL_RECORDS.map((record) => (
                <article
                  key={record.id}
                  className="flex flex-col justify-between rounded-sm border border-white/[0.1] bg-[#0B1020]/85 p-7 sm:p-9"
                >
                  <div>
                    <div className="flex items-start justify-between gap-6 border-b border-white/[0.08] pb-6">
                      <div>
                        <p className="text-xs text-[#C5A47E] tabular-nums">
                          <span>{record.yearOfPassing}</span>
                          <span className="mx-2 text-white/25" aria-hidden="true">·</span>
                          <span>{record.ageAtPassing}</span>
                        </p>
                        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5F4EF]">
                          {record.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#9B9EA6]">{record.classification}</p>
                      </div>

                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#C5A47E]/40 bg-[#070C1B]"
                        aria-hidden="true"
                      >
                        <span className="font-serif text-2xl text-[#C5A47E]/85">
                          {record.initial}
                        </span>
                      </div>
                    </div>

                    <dl className="mt-6 space-y-5">
                      <div>
                        <dt className="text-xs text-[#8D9099]">기록된 사건</dt>
                        <dd className="mt-1 font-serif text-base text-[#ECEAE4]">
                          {record.incident}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#8D9099]">생전의 모습</dt>
                        <dd className="mt-1.5 text-sm leading-[1.8] text-[#C8C6BE]">
                          {record.summary}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#8D9099]">남겨진 인연</dt>
                        <dd className="mt-1.5 text-sm leading-[1.8] text-[#A4A7B0]">
                          {record.legacy}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
