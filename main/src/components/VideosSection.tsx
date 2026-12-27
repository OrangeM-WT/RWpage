import { ArrowUpRight, Play } from 'lucide-react';
import { VideoItem } from '../types/archive';
import { normalizeExternalUrl } from '../utils/url';
import { WorkArtwork } from './WorkArtwork';

interface VideosSectionProps {
  videos: VideoItem[];
  youtubeChannelUrl: string;
}

export function VideosSection({
  videos,
  youtubeChannelUrl,
}: VideosSectionProps) {
  const hasChannelUrl = Boolean(youtubeChannelUrl.trim());

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-12 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b-2 border-[#181619] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#68625C]">
            PV · 티저 · 사운드트랙 ·{' '}
            <span className="font-catalog font-semibold text-[#FF5A1F]">{videos.length}</span>
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-bold tracking-[-0.025em] text-[#181619] sm:text-4xl">
            영상
          </h1>
        </div>

        {hasChannelUrl && (
          <a
            href={normalizeExternalUrl(youtubeChannelUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border-2 border-[#181619] bg-white px-4 py-2 text-xs font-semibold text-[#181619] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] whitespace-nowrap shrink-0"
          >
            <span>YouTube 바로가기</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {videos.length === 0 ? (
        <div className="mt-10 rounded-2xl border-2 border-dashed border-[#D9CFC2] bg-[#FAF9F7] px-6 py-20 text-center">
          <p className="font-display text-lg font-bold text-[#181619]">
            등록된 영상이 아직 없습니다
          </p>
          <p className="mt-2 text-sm text-[#68625C]">
            PV나 티저 영상이 공개되면 이곳에 차곡차곡 기록됩니다.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, idx) => {
          const hasVideoUrl = Boolean(video.videoUrl.trim());

          const mediaContent = (
            <>
              <WorkArtwork
                src={video.thumbnail}
                alt={video.title}
                title={video.title}
                catalogNumber={String(idx + 1).padStart(2, '0')}
                genre={video.category}
                className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#FF5A1F] shadow-sm transition-transform duration-150 group-hover:scale-105">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </div>
              <span className="font-catalog absolute bottom-3 right-3 rounded bg-[#181619]/85 px-2 py-0.5 text-[11px] text-white">
                {video.duration}
              </span>
            </>
          );

          return (
            <article
              key={video.id}
              className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#181619] bg-white shadow-[5px_5px_0_#181619] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#FF5A1F]"
            >
              {hasVideoUrl ? (
                <a
                  href={normalizeExternalUrl(video.videoUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-video w-full overflow-hidden bg-[#F4EFE9]"
                >
                  {mediaContent}
                </a>
              ) : (
                <div className="relative aspect-video w-full overflow-hidden bg-[#F4EFE9]">
                  {mediaContent}
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#68625C]">
                    <span className="font-semibold text-[#FF5A1F]">{video.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{video.workTitle}</span>
                  </div>
                  <h2 className="font-display mt-2 text-lg font-bold leading-snug text-[#181619]">
                    {video.title}
                  </h2>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EDE7DF] pt-4 text-xs">
                  <span className="font-catalog text-[#8C837A]">
                    {video.publishedAt.replace(/-/g, '.')}
                  </span>
                  {hasVideoUrl ? (
                    <a
                      href={normalizeExternalUrl(video.videoUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#181619] transition-colors hover:text-[#FF5A1F]"
                    >
                      <span>YouTube에서 보기</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[#8C837A]">공개 예정</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
        </div>
      )}
    </section>
  );
}
