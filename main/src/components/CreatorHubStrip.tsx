import { ArrowUpRight, BookMarked, MessageSquare, Youtube } from 'lucide-react';
import { CreatorProfile } from '../types/archive';
import { normalizeExternalUrl } from '../utils/url';

interface CreatorHubStripProps {
  profile: CreatorProfile;
}

export function CreatorHubStrip({ profile }: CreatorHubStripProps) {
  const links = [
    {
      id: 'crack',
      label: '크랙 프로필',
      url: profile.aiChatProfileUrl.trim(),
      icon: MessageSquare,
      featured: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: profile.youtubeUrl.trim(),
      icon: Youtube,
      featured: false,
    },
    {
      id: 'postype',
      label: 'Postype',
      url: profile.postypeUrl.trim(),
      icon: BookMarked,
      featured: false,
    },
  ];

  return (
    <div aria-label="공식 채널 바로가기" className="flex flex-col gap-3.5">
      {links.map((item) => {
        const Icon = item.icon;
        const hasUrl = Boolean(item.url);

        if (!hasUrl) {
          return (
            <div
              key={item.id}
              aria-disabled="true"
              title="준비 중"
              className="flex min-h-[68px] items-center justify-between gap-4 rounded-2xl border-2 border-[#D4CEC6] bg-[#FAF9F7] px-5 py-4 text-[#8C857D] select-none"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DDD7CF] bg-white text-[#A39C94]">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="truncate text-[16px] font-bold tracking-[-0.015em]">
                  {item.label}
                </span>
              </div>
            </div>
          );
        }

        return (
          <a
            key={item.id}
            href={normalizeExternalUrl(item.url)}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex min-h-[68px] items-center justify-between gap-4 rounded-2xl border-2 border-[#181619] px-5 py-4 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 ${
              item.featured
                ? 'bg-[#FF5A1F] text-white shadow-[5px_5px_0_#181619] hover:bg-[#DF440C] hover:shadow-[7px_7px_0_#181619]'
                : 'bg-white text-[#181619] shadow-[5px_5px_0_#181619] hover:bg-[#FFF0E6] hover:shadow-[7px_7px_0_#FF5A1F]'
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] transition-colors duration-150 ${
                  item.featured
                    ? 'border-white/30 bg-white/15 text-white'
                    : 'border-[#181619] bg-[#FFF0E6] text-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-white'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="truncate text-[16px] font-bold tracking-[-0.015em]">
                {item.label}
              </span>
            </div>

            <ArrowUpRight
              className={`h-5 w-5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                item.featured ? 'text-white' : 'text-[#181619] group-hover:text-[#FF5A1F]'
              }`}
              aria-hidden="true"
            />
          </a>
        );
      })}
    </div>
  );
}
