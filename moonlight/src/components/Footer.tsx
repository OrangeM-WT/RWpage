export function Footer() {
  return (
    <footer className="bg-[#060A17]/88 backdrop-blur-md py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-6 text-xs text-[#9B9EA6] sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-6">
          <a href="#world" className="transition-colors hover:text-[#ECEAE4] whitespace-nowrap">
            주요 장소
          </a>
          <a href="#system" className="transition-colors hover:text-[#ECEAE4] whitespace-nowrap">
            무속 체계
          </a>
          <a href="#characters" className="transition-colors hover:text-[#ECEAE4] whitespace-nowrap">
            등장인물
          </a>
          <a href="#weapons" className="transition-colors hover:text-[#ECEAE4] whitespace-nowrap">
            무구 추천
          </a>
          <a href="#memorial" className="transition-colors hover:text-[#ECEAE4] whitespace-nowrap">
            기밀
          </a>
        </div>

        <a href="#top" className="transition-colors hover:text-[#ECEAE4] whitespace-nowrap">
          맨 위로 이동
        </a>
      </div>
    </footer>
  );
}
