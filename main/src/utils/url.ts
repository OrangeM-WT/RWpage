import {
  ArchiveSnapshot,
  CreatorProfile,
  GalleryImageItem,
  RoadmapItem,
  RoadmapStage,
  VideoItem,
  WorkGenre,
  WorkItem,
  WorkStatus,
  WorkType,
} from '../types/archive';

export function normalizeExternalUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function isValidHttpUrl(rawUrl: string): boolean {
  const normalized = normalizeExternalUrl(rawUrl);
  if (!normalized) return false;
  try {
    const parsed = new URL(normalized);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function formatUrlDomain(rawUrl: string): string {
  const normalized = normalizeExternalUrl(rawUrl);
  if (!normalized) return '';
  try {
    const parsed = new URL(normalized);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}

export function extractYoutubeThumbnail(rawUrl: string): string | null {
  const normalized = normalizeExternalUrl(rawUrl);
  if (!normalized) return null;
  try {
    const parsed = new URL(normalized);
    let videoId = '';
    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.slice(1).split('/')[0];
    } else if (parsed.hostname.includes('youtube.com')) {
      videoId = parsed.searchParams.get('v') ?? '';
      if (!videoId && parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] ?? '';
      }
    }
    if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    }
    return null;
  } catch {
    return null;
  }
}

const VALID_TYPES = new Set<string>(Object.values(WorkType));
const VALID_GENRES = new Set<string>(Object.values(WorkGenre));
const VALID_STATUSES = new Set<string>(Object.values(WorkStatus));
const VALID_STAGES = new Set<string>(Object.values(RoadmapStage));

export function parseArchiveSnapshot(jsonText: string): {
  profile?: Partial<CreatorProfile>;
  works: WorkItem[];
  videos?: VideoItem[];
  galleryImages?: GalleryImageItem[];
  roadmap?: RoadmapItem[];
} {
  const parsed: unknown = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('올바른 JSON 형식이 아닙니다.');
  }

  const candidate = parsed as Partial<ArchiveSnapshot>;
  if (!Array.isArray(candidate.works) || candidate.works.length === 0) {
    throw new Error('작품 목록(works)이 비어 있거나 올바르지 않습니다.');
  }

  const sanitizedWorks: WorkItem[] = candidate.works.map((item, idx) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`${idx + 1}번째 작품 항목이 손상되었습니다.`);
    }
    const title = typeof item.title === 'string' ? item.title.trim() : '';
    const introPageUrl = typeof item.introPageUrl === 'string' ? item.introPageUrl.trim() : '';
    if (!title) {
      throw new Error(`${idx + 1}번째 작품에 제목이 누락되었습니다.`);
    }

    return {
      id: typeof item.id === 'string' && item.id ? item.id : `imported-${Date.now()}-${idx}`,
      catalogNumber:
        typeof item.catalogNumber === 'string' && item.catalogNumber
          ? item.catalogNumber
          : String(idx + 1).padStart(2, '0'),
      type: VALID_TYPES.has(String(item.type))
        ? (item.type as WorkType)
        : WorkType.Story,
      title,
      englishTitle: typeof item.englishTitle === 'string' ? item.englishTitle : undefined,
      tagline: typeof item.tagline === 'string' ? item.tagline : '',
      genre: VALID_GENRES.has(String(item.genre))
        ? (item.genre as WorkGenre)
        : WorkGenre.RomanceFantasy,
      year:
        typeof item.year === 'number' && Number.isFinite(item.year)
          ? item.year
          : new Date().getFullYear(),
      status: VALID_STATUSES.has(String(item.status))
        ? (item.status as WorkStatus)
        : WorkStatus.Published,
      keywords: Array.isArray(item.keywords)
        ? item.keywords.filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
        : [],
      synopsis: typeof item.synopsis === 'string' ? item.synopsis : '',
      characters: Array.isArray(item.characters)
        ? item.characters
            .filter(
              (c): c is { name: string; role: string } =>
                Boolean(c && typeof c.name === 'string' && typeof c.role === 'string'),
            )
            .map((c) => ({ name: c.name.trim(), role: c.role.trim() }))
        : [],
      introPageUrl: introPageUrl ? normalizeExternalUrl(introPageUrl) : '',
      chatUrl:
        typeof item.chatUrl === 'string' && item.chatUrl.trim()
          ? normalizeExternalUrl(item.chatUrl)
          : undefined,
      platformName: typeof item.platformName === 'string' ? item.platformName : 'AI 챗 소개 페이지',
      coverImage: typeof item.coverImage === 'string' ? item.coverImage : '',
      isFeatured: Boolean(item.isFeatured),
      updatedAt:
        typeof item.updatedAt === 'string' && item.updatedAt
          ? item.updatedAt
          : new Date().toISOString().slice(0, 10),
    };
  });

  if (!sanitizedWorks.some((w) => w.isFeatured)) {
    sanitizedWorks[0].isFeatured = true;
  }

  let profile: Partial<CreatorProfile> | undefined;
  if (candidate.profile && typeof candidate.profile === 'object') {
    const p = candidate.profile as Partial<CreatorProfile>;
    profile = {
      archiveName:
        typeof p.archiveName === 'string' && p.archiveName.trim() ? p.archiveName.trim() : undefined,
      creatorName:
        typeof p.creatorName === 'string' && p.creatorName.trim() ? p.creatorName.trim() : undefined,
      handle: typeof p.handle === 'string' ? p.handle.trim() : undefined,
      bio: typeof p.bio === 'string' ? p.bio.trim() : undefined,
      aiChatProfileLabel:
        typeof p.aiChatProfileLabel === 'string' ? p.aiChatProfileLabel.trim() : undefined,
      aiChatProfileUrl:
        typeof p.aiChatProfileUrl === 'string' ? normalizeExternalUrl(p.aiChatProfileUrl) : undefined,
      youtubeLabel: typeof p.youtubeLabel === 'string' ? p.youtubeLabel.trim() : undefined,
      youtubeUrl: typeof p.youtubeUrl === 'string' ? normalizeExternalUrl(p.youtubeUrl) : undefined,
      postypeLabel: typeof p.postypeLabel === 'string' ? p.postypeLabel.trim() : undefined,
      postypeUrl: typeof p.postypeUrl === 'string' ? normalizeExternalUrl(p.postypeUrl) : undefined,
    };
  }

  const videos = Array.isArray(candidate.videos)
    ? candidate.videos
        .filter((v): v is VideoItem => Boolean(v && typeof v.title === 'string' && typeof v.videoUrl === 'string'))
        .map((v, idx) => ({
          id: v.id || `video-import-${idx}`,
          title: v.title.trim(),
          workTitle: typeof v.workTitle === 'string' ? v.workTitle.trim() : '',
          category: typeof v.category === 'string' ? v.category.trim() : 'PV',
          duration: typeof v.duration === 'string' ? v.duration.trim() : '01:30',
          videoUrl: normalizeExternalUrl(v.videoUrl),
          thumbnail: typeof v.thumbnail === 'string' ? v.thumbnail : '',
          publishedAt: typeof v.publishedAt === 'string' ? v.publishedAt : new Date().toISOString().slice(0, 10),
        }))
    : undefined;

  const galleryImages = Array.isArray(candidate.galleryImages)
    ? candidate.galleryImages
        .filter((g): g is GalleryImageItem => Boolean(g && typeof g.title === 'string' && typeof g.imageUrl === 'string'))
        .map((g, idx) => ({
          id: g.id || `img-import-${idx}`,
          title: g.title.trim(),
          workTitle: typeof g.workTitle === 'string' ? g.workTitle.trim() : '',
          caption: typeof g.caption === 'string' ? g.caption.trim() : '',
          imageUrl: g.imageUrl,
          year: typeof g.year === 'number' ? g.year : new Date().getFullYear(),
        }))
    : undefined;

  const roadmap = Array.isArray(candidate.roadmap)
    ? candidate.roadmap
        .filter((r): r is RoadmapItem => Boolean(r && typeof r.title === 'string'))
        .map((r, idx) => ({
          id: r.id || `road-import-${idx}`,
          quarter: typeof r.quarter === 'string' ? r.quarter.trim() : '2027 Q1',
          title: r.title.trim(),
          genre: VALID_GENRES.has(String(r.genre)) ? (r.genre as WorkGenre) : WorkGenre.RomanceFantasy,
          summary: typeof r.summary === 'string' ? r.summary.trim() : '',
          stage: VALID_STAGES.has(String(r.stage)) ? (r.stage as RoadmapStage) : RoadmapStage.Planned,
        }))
    : undefined;

  return { profile, works: sanitizedWorks, videos, galleryImages, roadmap };
}
