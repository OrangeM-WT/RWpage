import { ArrowDownRight } from 'lucide-react';
import { ASSETS, BACKGROUND_POINTS } from '../data/worldData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="top" className="relative border-b border-white/[0.1]">
      <div className="mx-auto max-w-[1200px] px-6 pt-28 pb-16 sm:pt-36 lg:pt-44 lg:pb-20">
        {/* Centered Title Logo & Copy over the Open Moonlit Sky */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h1 className="sr-only">월하신록</h1>
          <div className="w-full max-w-[300px] sm:max-w-[420px]">
            <ResilientImage
              src={ASSETS.logoTitle}
              alt="월하신록 타이틀 로고"
              fallbackTitle="월하신록"
              className="h-auto w-full object-contain drop-shadow-[0_6px_28px_rgba(4,8,24,0.85)]"
            />
          </div>

          <p className="mt-8 font-serif text-xl leading-[1.6] text-[#F6F5F0] drop-shadow-[0_2px_14px_rgba(4,8,24,0.9)] sm:text-2xl">
            달빛이 스미는 자리, 보이지 않던 것들이 깨어난다.
          </p>

          <p className="mt-3 max-w-lg text-[15px] leading-[1.8] text-[#DCE4F2] drop-shadow-[0_2px_12px_rgba(4,8,24,0.9)] sm:text-base">
            믿지 않아도 곁에 머무는 신령과 귀신, 그리고 경계에 선 사람들의 기록.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <a
              href="#characters"
              className="inline-flex items-center gap-2 rounded-sm bg-[#ECEAE4] px-6 py-3 text-sm font-medium text-[#0B0C0F] transition-colors duration-150 hover:bg-[#D5D2C8] whitespace-nowrap shrink-0"
            >
              등장인물 살펴보기
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#world"
              className="py-2 text-sm text-[#F4F3EE] underline decoration-white/40 underline-offset-8 transition-colors duration-150 hover:text-white hover:decoration-white whitespace-nowrap shrink-0"
            >
              주요 장소 둘러보기
            </a>

            <a
              href="#weapons"
              className="py-2 text-sm text-[#B7D6F0] transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
            >
              무구 랜덤 추천
            </a>
          </div>
        </div>

        {/* Concise World Background Explanation over translucent dark panel */}
        <div
          id="background"
          className="mt-24 rounded-sm border border-white/[0.1] bg-[#070C1B]/72 p-6 backdrop-blur-md sm:p-8 lg:mt-28"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-baseline">
            <h2 className="font-serif text-xl font-semibold text-[#F5F4EF]">
              배경 — 2026년 대한민국
            </h2>
            <p className="text-xs text-[#A9B7CE]">
              한국 무속 · 민간신앙 · 설화 기반 세계관
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            {BACKGROUND_POINTS.map((point) => (
              <div key={point.index}>
                <span className="font-mono text-xs text-[#9DC1E0] tabular-nums">
                  {point.index}
                </span>
                <h3 className="mt-1.5 font-serif text-base font-semibold text-[#ECEAE4]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.75] text-[#CBD3E1]">{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
